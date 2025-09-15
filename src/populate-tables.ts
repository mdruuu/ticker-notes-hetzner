import { db, closeDatabase } from './db';
import { generateYahooTicker } from './utils/yahoo-ticker';
import { industries, sectors, countries } from './utils/extDefinitions';
import { isETF } from './utils/is-etf';

const API_URL = 'https://ondemand.fasterdd.com/datapi/v1/screen-all';

interface RawRowData {
  ticker: string;
  company_name: string;
  tradingitemid: number;
  companyid: number;
  usdtev: number | null;
  usdmarketcap: number | null;
  usdc: number | null;
  simpleindustryid: number | null;
  region: string | null;
  countryid: number | null;
  companycountryid: number | null;
  exchangesymbol: string | null;
}

async function fetchRawScreenData(): Promise<{ rows: any[] }> {
  const startTime = Date.now();
  console.log(`[${new Date().toISOString()}] Starting TIKR companies update task`);

  try {
    const token = process.env.SCRAPER_TIKR_MASTER_BYPASS_TOKEN;
    
    if (!token) {
      throw new Error('Token not found in environment variables');
    }

    console.log(`[${new Date().toISOString()}] Making API request to scraping server.`);
    
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json() as { rows: any[] };
    
    console.log(`[${new Date().toISOString()}] API response received:`, {
      hasRows: !!data.rows,
      rowCount: data.rows?.length || 0,
    });

    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] API fetch completed in ${duration}ms`);
    
    return data;

  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[${new Date().toISOString()}] API fetch failed after ${duration}ms:`, error);
    throw error;
  }
}

// Helper functions
function getCountryNameById(countryId: number): string | null {
  const country = countries.find(c => parseInt(c.indexKey) === countryId);
  return country ? country.text : null;
}

function getIndustryName(industryId: number): string | null {
  return industries[industryId] || null;
}

function getSectorName(industryId: number): string | null {
  return sectors[industryId] || null;
}


function parseRowData(row: any): RawRowData {
  if (Array.isArray(row)) {
    return {
      ticker: row[0],
      company_name: row[1],
      tradingitemid: parseInt(row[2]),
      companyid: parseInt(row[3]),
      usdtev: row[4] ? parseFloat(row[4]) : null,
      usdmarketcap: row[5] ? parseFloat(row[5]) : null,
      usdc: row[6] ? parseFloat(row[6]) : null,
      simpleindustryid: row[7] ? parseInt(row[7]) : null,
      region: row[8] || null,
      countryid: row[9] ? parseInt(row[9]) : null,
      companycountryid: row[10] ? parseInt(row[10]) : null,
      exchangesymbol: row[11] || null,
    };
  }
  
  return {
    ticker: row.ticker,
    company_name: row.company_name,
    tradingitemid: parseInt(row.tradingitemid),
    companyid: parseInt(row.companyid),
    usdtev: row.usdtev ? parseFloat(row.usdtev) : null,
    usdmarketcap: row.usdmarketcap ? parseFloat(row.usdmarketcap) : null,
    usdc: row.usdc ? parseFloat(row.usdc) : null,
    simpleindustryid: row.simpleindustryid ? parseInt(row.simpleindustryid) : null,
    region: row.region || null,
    countryid: row.countryid ? parseInt(row.countryid) : null,
    companycountryid: row.companycountryid ? parseInt(row.companycountryid) : null,
    exchangesymbol: row.exchangesymbol || null,
  };
}

async function processNormalizedData(parsedRows: RawRowData[]): Promise<{
  companiesProcessed: number;
  tickersUpdated: number;
  nameChanges: number;
  delistedCount: number;
  errors: number;
}> {
  const client = await db.connect();
  
  let companiesProcessed = 0;
  let tickersUpdated = 0;
  let nameChanges = 0;
  let delistedCount = 0;
  let errors = 0;
  let tickersMarkedOld = 0;

  try {
    await client.query('BEGIN');

    // Create temp table for incoming data
    await client.query(`
      CREATE TEMP TABLE incoming_data (
        ticker text,
        company_name text,
        tradingitemid integer PRIMARY KEY,
        companyid integer,
        usdtev numeric,
        usdmarketcap numeric,
        usdc numeric,
        simpleindustryid integer,
        region text,
        countryid integer,
        companycountryid integer,
        exchangesymbol text
      )
    `);

    // Batch insert all incoming data
    const batchSize = 1000;
    for (let i = 0; i < parsedRows.length; i += batchSize) {
      const batch = parsedRows.slice(i, i + batchSize);
      const values: any[] = [];
      const placeholders: string[] = [];

      batch.forEach((row, idx) => {
        const baseIdx = idx * 12;
        placeholders.push(`($${baseIdx + 1}, $${baseIdx + 2}, $${baseIdx + 3}, $${baseIdx + 4}, $${baseIdx + 5}, $${baseIdx + 6}, $${baseIdx + 7}, $${baseIdx + 8}, $${baseIdx + 9}, $${baseIdx + 10}, $${baseIdx + 11}, $${baseIdx + 12})`);
        values.push(
          row.ticker, row.company_name, row.tradingitemid, row.companyid,
          row.usdtev, row.usdmarketcap, row.usdc, row.simpleindustryid,
          row.region, row.countryid, row.companycountryid, row.exchangesymbol
        );
      });

      await client.query(`
        INSERT INTO incoming_data VALUES ${placeholders.join(', ')}
      `, values);
    }

    // Insert raw data into tikr_output with ETF detection
    console.log(`[${new Date().toISOString()}] Inserting raw data into tikr_output table`);

    for (let i = 0; i < parsedRows.length; i += batchSize) {
      const batch = parsedRows.slice(i, i + batchSize);
      const values: any[] = [];
      const placeholders: string[] = [];

      batch.forEach((row, idx) => {
        const baseIdx = idx * 13;
        const etfStatus = isETF(row.company_name, row.simpleindustryid);
        placeholders.push(`($${baseIdx + 1}, $${baseIdx + 2}, $${baseIdx + 3}, $${baseIdx + 4}, $${baseIdx + 5}, $${baseIdx + 6}, $${baseIdx + 7}, $${baseIdx + 8}, $${baseIdx + 9}, $${baseIdx + 10}, $${baseIdx + 11}, $${baseIdx + 12}, $${baseIdx + 13})`);
        values.push(
          row.exchangesymbol, row.ticker, row.company_name, row.tradingitemid, row.companyid,
          row.usdtev, row.usdmarketcap, row.usdc, row.simpleindustryid,
          row.region, row.countryid, row.companycountryid, etfStatus
        );
      });

      await client.query(`
        INSERT INTO cashtag.tikr_output (
          exchangesymbol, ticker, company_name, tradingitemid, companyid,
          usdtev, usdmarketcap, usdc, simpleindustryid,
          region, countryid, companycountryid, is_etf
        )
        VALUES ${placeholders.join(', ')}
        ON CONFLICT (tradingitemid)
        DO UPDATE SET
          exchangesymbol = EXCLUDED.exchangesymbol,
          ticker = EXCLUDED.ticker,
          company_name = EXCLUDED.company_name,
          companyid = EXCLUDED.companyid,
          usdtev = EXCLUDED.usdtev,
          usdmarketcap = EXCLUDED.usdmarketcap,
          usdc = EXCLUDED.usdc,
          simpleindustryid = EXCLUDED.simpleindustryid,
          region = EXCLUDED.region,
          countryid = EXCLUDED.countryid,
          companycountryid = EXCLUDED.companycountryid,
          is_etf = EXCLUDED.is_etf,
          created_at = NOW()
      `, values);
    }

    // Step 1: Handle existing companies with name changes
    const nameChangeResult = await client.query(`
      WITH name_changes AS (
        SELECT
          c.id as company_id,
          c.name as old_name,
          i.company_name as new_name,
          i.companyid
        FROM cashtag.companies c
        INNER JOIN incoming_data i ON c.companyid = i.companyid
        WHERE c.name != i.company_name
      )
      INSERT INTO cashtag.company_name_history (company_id, old_name, changed_at)
      SELECT company_id, old_name, NOW()
      FROM name_changes
      RETURNING company_id
    `);
    nameChanges = nameChangeResult.rowCount || 0;

    // Update company names
    await client.query(`
      UPDATE cashtag.companies c
      SET
        name = i.company_name,
        updated_at = NOW()
      FROM incoming_data i
      WHERE c.companyid = i.companyid
      AND c.name != i.company_name
    `);

    // Step 2: Insert new companies with ETF detection from tikr_output
    const newCompaniesResult = await client.query(`
      INSERT INTO cashtag.companies (companyid, name, is_etf, is_active, data_source)
      SELECT DISTINCT
        i.companyid,
        i.company_name,
        COALESCE(t.is_etf, false),
        true,
        'extProvider'
      FROM incoming_data i
      LEFT JOIN cashtag.companies c ON c.companyid = i.companyid
      LEFT JOIN cashtag.tikr_output t ON t.companyid = i.companyid
      WHERE c.id IS NULL
      ON CONFLICT (companyid) DO NOTHING
      RETURNING id, companyid
    `);
    companiesProcessed = newCompaniesResult.rowCount || 0;

    // Update existing companies' ETF status based on tikr_output detection
    await client.query(`
      UPDATE cashtag.companies c
      SET is_etf = t.is_etf
      FROM cashtag.tikr_output t
      WHERE c.companyid = t.companyid
      AND c.is_etf != t.is_etf
    `);

    // Step 3: Handle ticker changes - mark old tickers as not current
    const tickerChangeResult = await client.query(`
      UPDATE cashtag.tickers t
      SET is_current = false
      FROM (
        SELECT DISTINCT t2.id
        FROM cashtag.tickers t2
        INNER JOIN cashtag.companies c ON t2.company_id = c.id
        INNER JOIN incoming_data i ON t2.tradingitemid = i.tradingitemid
        WHERE t2.ticker != i.ticker
        AND t2.is_current = true
      ) changed
      WHERE t.id = changed.id
      RETURNING t.id
    `);
    
    tickersMarkedOld = tickerChangeResult.rowCount || 0;

    // Step 4: Insert or update tickers
    const tickerUpsertResult = await client.query(`
      INSERT INTO cashtag.tickers (
        company_id,
        listed_country_id,
        listed_country,
        tradingitemid,
        ticker,
        exchange,
        yahoo_ticker,
        is_current,
        data_source
      )
      SELECT
        c.id,
        i.countryid,
        i.region, -- Will be updated below with proper country names
        i.tradingitemid,
        i.ticker,
        i.exchangesymbol,
        NULL, -- Will be updated below with proper yahoo ticker generation
        true,
        'extProvider'
      FROM incoming_data i
      INNER JOIN cashtag.companies c ON c.companyid = i.companyid
      LEFT JOIN cashtag.tickers t ON t.tradingitemid = i.tradingitemid AND t.ticker = i.ticker AND t.is_current = true
      WHERE t.id IS NULL
      RETURNING id
    `);
    tickersUpdated = tickerUpsertResult.rowCount || 0;

    // Update Yahoo tickers and listed country names using utility functions
    const tickersForUpdate = await client.query(`
      SELECT t.id, t.ticker, t.exchange, t.listed_country_id
      FROM cashtag.tickers t
      WHERE t.is_current = true AND (t.yahoo_ticker IS NULL OR t.listed_country = 'region')
    `);

    for (const ticker of tickersForUpdate.rows) {
      const yahooTicker = generateYahooTicker(ticker.ticker, ticker.exchange);
      const countryName = getCountryNameById(ticker.listed_country_id);

      await client.query(`
        UPDATE cashtag.tickers
        SET
          yahoo_ticker = COALESCE($1, yahoo_ticker),
          listed_country = COALESCE($2, listed_country)
        WHERE id = $3
      `, [yahooTicker, countryName, ticker.id]);
    }

    // Step 5: Update or insert company_data with enriched text fields
    const companyDataForUpdate = await client.query(`
      SELECT DISTINCT
        c.id as company_id,
        i.companycountryid,
        i.simpleindustryid,
        i.region
      FROM incoming_data i
      INNER JOIN cashtag.companies c ON c.companyid = i.companyid
    `);

    for (const row of companyDataForUpdate.rows) {
      const hqCountryName = getCountryNameById(row.companycountryid);
      const industryName = getIndustryName(row.simpleindustryid);
      const sectorName = getSectorName(row.simpleindustryid);

      await client.query(`
        INSERT INTO cashtag.company_data (
          company_id,
          hq_country_id,
          industry_id,
          sector_id,
          region,
          hq_country,
          industry,
          sector,
          data_source
        )
        VALUES ($1, $2, $3, $3, $4, $5, $6, $7, 'extProvider')
        ON CONFLICT (company_id)
        DO UPDATE SET
          hq_country_id = EXCLUDED.hq_country_id,
          industry_id = EXCLUDED.industry_id,
          sector_id = EXCLUDED.sector_id,
          region = EXCLUDED.region,
          hq_country = EXCLUDED.hq_country,
          industry = EXCLUDED.industry,
          sector = EXCLUDED.sector,
          created_at = cashtag.company_data.created_at -- preserve original created_at
      `, [
        row.company_id,
        row.companycountryid,
        row.simpleindustryid,
        row.region,
        hqCountryName,
        industryName,
        sectorName
      ]);
    }

    // Step 6: Insert market data (always insert new records for time-series)
    await client.query(`
      INSERT INTO cashtag.ext_market_data (
        ticker_id,
        usdmarketcap,
        usdev,
        usdc,
        implied_shares_outstanding,
        created_at,
        updated_at
      )
      SELECT
        t.id,
        CASE
          WHEN i.usdmarketcap IS NOT NULL THEN ROUND(i.usdmarketcap)::integer
          ELSE NULL
        END,
        CASE
          WHEN i.usdtev IS NOT NULL THEN ROUND(i.usdtev)::integer
          ELSE NULL
        END,
        i.usdc,
        CASE
          WHEN i.usdmarketcap IS NOT NULL AND i.usdc IS NOT NULL AND i.usdc > 0
          THEN (i.usdmarketcap * 1000000) / i.usdc
          ELSE NULL
        END,
        NOW(),
        NOW()
      FROM incoming_data i
      INNER JOIN cashtag.companies c ON c.companyid = i.companyid
      INNER JOIN cashtag.tickers t ON t.tradingitemid = i.tradingitemid AND t.is_current = true
    `);

    // Step 7: Handle delisted companies
    // Get all companyids from incoming data
    const incomingCompanyIds = parsedRows.map(row => row.companyid);
    
    if (incomingCompanyIds.length > 0) {
      // Mark companies as inactive if they're missing and have small market cap
      const delistedResult = await client.query(`
        WITH latest_market_data AS (
          SELECT DISTINCT ON (t.company_id)
            t.company_id,
            m.usdmarketcap
          FROM cashtag.tickers t
          INNER JOIN cashtag.ext_market_data m ON m.ticker_id = t.id
          WHERE t.is_current = true
          ORDER BY t.company_id, m.created_at DESC
        )
        UPDATE cashtag.companies c
        SET
          is_active = false,
          updated_at = NOW()
        FROM latest_market_data lmd
        WHERE c.id = lmd.company_id
        AND c.is_active = true
        AND c.companyid != ALL($1)
        AND (lmd.usdmarketcap IS NULL OR lmd.usdmarketcap > 4)
        RETURNING c.id, c.name, lmd.usdmarketcap
      `, [incomingCompanyIds]);

      delistedCount = delistedResult.rowCount || 0;

      // Log some examples of delisted companies
      const examples = delistedResult.rows.slice(0, 5);
      for (const company of examples) {
        console.log(`[${new Date().toISOString()}] Marked as inactive: ${company.name} (Market Cap: ${company.usdmarketcap || 0}M)`);
      }

      // Log count of preserved large cap companies
      const preservedResult = await client.query(`
        WITH latest_market_data AS (
          SELECT DISTINCT ON (t.company_id)
            t.company_id,
            m.usdmarketcap
          FROM cashtag.tickers t
          INNER JOIN cashtag.ext_market_data m ON m.ticker_id = t.id
          WHERE t.is_current = true
          ORDER BY t.company_id, m.created_at DESC
        )
        SELECT COUNT(*) as count
        FROM cashtag.companies c
        INNER JOIN latest_market_data lmd ON c.id = lmd.company_id
        WHERE c.is_active = true
        AND c.companyid != ALL($1)
        AND lmd.usdmarketcap >= 4
      `, [incomingCompanyIds]);

      const preservedCount = parseInt(preservedResult.rows[0]?.count || '0');
      console.log(`[${new Date().toISOString()}] Preserved ${preservedCount} large cap companies not in feed`);
    }

    await client.query('COMMIT');
    
    console.log(`[${new Date().toISOString()}] Transaction completed successfully`);

  } catch (error) {
    await client.query('ROLLBACK');
    console.error(`[${new Date().toISOString()}] Transaction failed:`, error);
    errors = parsedRows.length;
    throw error;
  } finally {
    client.release();
  }

  return {
    companiesProcessed,
    tickersUpdated: tickersUpdated + tickersMarkedOld,
    nameChanges,
    delistedCount,
    errors
  };
}

export async function populateNormalizedTables(): Promise<any> {
  const data = await fetchRawScreenData();

  console.log(`[${new Date().toISOString()}] Processing ${data.rows.length} rows for normalized table insertion`);

  // Parse all rows
  const parsedRows: RawRowData[] = [];
  let parseErrorCount = 0;

  for (const row of data.rows) {
    try {
      parsedRows.push(parseRowData(row));
    } catch (error) {
      parseErrorCount++;
      console.error(`[${new Date().toISOString()}] Error parsing row:`, error, row);
    }
  }

  console.log(`[${new Date().toISOString()}] Parsed ${parsedRows.length} rows successfully, ${parseErrorCount} parse errors`);

  // Process the normalized data
  const result = await processNormalizedData(parsedRows);
  
  const summary = {
    totalRows: data.rows.length,
    parsedSuccessfully: parsedRows.length,
    parseErrors: parseErrorCount,
    newCompanies: result.companiesProcessed,
    tickerChanges: result.tickersUpdated,
    nameChanges: result.nameChanges,
    companiesDelisted: result.delistedCount,
    processingErrors: result.errors
  };

  console.log(`[${new Date().toISOString()}] ✅ Normalized table population completed:`, summary);
  
  return summary;
}

// Allow running this script directly
if (import.meta.main) {
  try {
    const result = await populateNormalizedTables();
    console.log(`[${new Date().toISOString()}] Script completed successfully:`, result);
    await closeDatabase();
    process.exit(0);
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Script failed:`, error);
    await closeDatabase();
    process.exit(1);
  }
}