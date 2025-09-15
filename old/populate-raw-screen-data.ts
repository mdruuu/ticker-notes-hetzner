/**
 * Script to fetch and populate raw screen data from the scraper API
 */

import { db, closeDatabase } from '../src/db';

const API_URL = 'https://ondemand.fasterdd.com/datapi/v1/screen-all';

async function fetchRawScreenData(): Promise<any> {
  const startTime = Date.now();
  console.log(`[${new Date().toISOString()}] Starting populate-raw-screen-data task`);

  try {
    const token = process.env.SCRAPER_TIKR_MASTER_BYPASS_TOKEN;
    
    if (!token) {
      throw new Error('SCRAPER_TIKR_MASTER_BYPASS_TOKEN not found in environment variables');
    }

    console.log(`[${new Date().toISOString()}] Making API request to ${API_URL}`);
    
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
    
    // Log basic info about the response
    console.log(`[${new Date().toISOString()}] API response received:`, {
      hasRows: !!data.rows,
      rowCount: data.rows?.length || 0,
      sampleData: data.rows?.[0] || {},
    });

    // Here you would typically save the data to a database or file
    // For now, we'll just log successful completion
    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] populate-raw-screen-data completed successfully in ${duration}ms`);
    
    return data;

  } catch (error) {
    const duration = Date.now() - startTime;
    console.error(`[${new Date().toISOString()}] populate-raw-screen-data failed after ${duration}ms:`, error);
    throw error;
  }
}


interface RowData {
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

function parseRowData(row: any): RowData {
  // Assuming the data comes as an array in the specified order:
  // ticker company_name tradingitemid companyid usdtev usdmarketcap usdc simpleindustryid region countryid companycountryid exchangesymbol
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
  
  // If it's already an object, use it directly (with some validation)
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


async function batchUpsertData(parsedRows: RowData[]): Promise<{ successCount: number; errorCount: number; historyMoveCount: number }> {
  const client = await db.connect();
  let successCount = 0;
  let errorCount = 0;
  let historyMoveCount = 0;

  try {
    await client.query('BEGIN');

    // Create temporary table for incoming data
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

    // Batch insert all incoming data into temp table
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
        INSERT INTO incoming_data (
          ticker, company_name, tradingitemid, companyid, usdtev,
          usdmarketcap, usdc, simpleindustryid, region, countryid,
          companycountryid, exchangesymbol
        ) VALUES ${placeholders.join(', ')}
      `, values);
    }

    // Move changed records to history in a single operation
    const historyResult = await client.query(`
      INSERT INTO companies.tikr_history (
        exchangesymbol, ticker, company_name, tradingitemid, companyid,
        usdtev, usdmarketcap, usdc, simpleindustryid, region,
        countryid, companycountryid, moved_at
      )
      SELECT
        e.exchangesymbol, e.ticker, e.company_name, e.tradingitemid, e.companyid,
        e.usdtev, e.usdmarketcap, e.usdc, e.simpleindustryid, e.region,
        e.countryid, e.companycountryid, NOW()
      FROM companies.tikr_output e
      INNER JOIN incoming_data i ON e.tradingitemid = i.tradingitemid
      WHERE e.ticker != i.ticker OR e.company_name != i.company_name
    `);

    historyMoveCount = historyResult.rowCount || 0;

    // Batch upsert from temp table
    const upsertResult = await client.query(`
      INSERT INTO companies.tikr_output (
        ticker, company_name, tradingitemid, companyid, usdtev,
        usdmarketcap, usdc, simpleindustryid, region, countryid,
        companycountryid, exchangesymbol, created_at, updated_at
      )
      SELECT
        ticker, company_name, tradingitemid, companyid, usdtev,
        usdmarketcap, usdc, simpleindustryid, region, countryid,
        companycountryid, exchangesymbol, NOW(), NOW()
      FROM incoming_data
      ON CONFLICT (tradingitemid)
      DO UPDATE SET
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
        exchangesymbol = EXCLUDED.exchangesymbol,
        updated_at = NOW()
    `);

    successCount = upsertResult.rowCount || 0;
    await client.query('COMMIT');

    console.log(`[${new Date().toISOString()}] Batch processing completed: ${successCount} rows processed, ${historyMoveCount} moved to history`);

  } catch (error) {
    await client.query('ROLLBACK');
    errorCount = parsedRows.length;
    console.error(`[${new Date().toISOString()}] Batch processing failed:`, error);
    throw error;
  } finally {
    client.release();
  }

  return { successCount, errorCount, historyMoveCount };
}

export async function populateRawScreenData(): Promise<any> {
  const data = await fetchRawScreenData();

  console.log(`[${new Date().toISOString()}] Processing ${data.rows.length} rows for tikr_output insertion`);

  // Parse all rows first
  const parsedRows: RowData[] = [];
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

  // Batch process the data
  const { successCount, errorCount, historyMoveCount } = await batchUpsertData(parsedRows);
  
  // Handle companies that are missing from the new data feed
  console.log(`[${new Date().toISOString()}] Checking for missing companies to mark inactive...`);

  let inactiveCount = 0;
  let preservedCount = 0;

  try {
    // Get all tradingitemids from successfully parsed data
    const incomingTradingItemIds = parsedRows.map(row => row.tradingitemid);

    // Skip if no incoming data
    if (incomingTradingItemIds.length === 0) {
      console.log(`[${new Date().toISOString()}] No incoming data to compare against, skipping missing company check`);
    } else {
      // Batch update inactive companies with small market caps in a single query
      const inactiveResult = await db.query(`
        UPDATE companies.tikr_output
        SET is_active = false, updated_at = NOW()
        WHERE is_active = true
        AND tradingitemid != ALL($1)
        AND (usdmarketcap IS NULL OR usdmarketcap < 4)
        RETURNING tradingitemid, ticker, company_name, usdmarketcap
      `, [incomingTradingItemIds]);

      inactiveCount = inactiveResult.rowCount || 0;

      // Count preserved large cap companies
      const preservedResult = await db.query(`
        SELECT COUNT(*) as count
        FROM companies.tikr_output
        WHERE is_active = true
        AND tradingitemid != ALL($1)
        AND usdmarketcap >= 4
      `, [incomingTradingItemIds]);

      preservedCount = parseInt(preservedResult.rows[0]?.count || '0');

      console.log(`[${new Date().toISOString()}] Missing companies processed: ${inactiveCount} marked inactive, ${preservedCount} large caps preserved`);

      // Log some examples of what was marked inactive (limit to 5 for readability)
      const exampleInactive = inactiveResult.rows.slice(0, 5);
      for (const company of exampleInactive) {
        const marketCap = parseFloat(company.usdmarketcap) || 0;
        console.log(`[${new Date().toISOString()}] Example inactive (${marketCap}B): ${company.ticker} - ${company.company_name}`);
      }
    }
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Error handling missing companies:`, error);
  }
  
  console.log(`[${new Date().toISOString()}] ✅ tikr_output data insertion completed: ${successCount} successful, ${errorCount + parseErrorCount} errors, ${historyMoveCount} moved to history, ${inactiveCount} marked inactive, ${preservedCount} large caps preserved`);
  return {
    success: successCount,
    errors: errorCount + parseErrorCount,
    historyMoved: historyMoveCount,
    markedInactive: inactiveCount,
    preservedLargeCaps: preservedCount,
    total: data.rows.length
  };
}

// Allow running this script directly
if (import.meta.main) {
  try {
    const result = await populateRawScreenData();
    console.log(`[${new Date().toISOString()}] Script completed successfully:`, result);
    await closeDatabase();
    process.exit(0);
  } catch (error) {
    console.error(`[${new Date().toISOString()}] Script failed:`, error);
    await closeDatabase();
    process.exit(1);
  }
}

