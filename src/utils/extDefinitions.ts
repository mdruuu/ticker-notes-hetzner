const industries: Record<number, string> = {
	1: 'Energy Equipment and Services',
	2: 'Oil, Gas and Consumable Fuels',
	3: 'Chemicals',
	4: 'Construction Materials',
	5: 'Containers and Packaging',
	6: 'Metals and Mining',
	7: 'Paper and Forest Products',
	8: 'Aerospace and Defense',
	9: 'Building Products',
	10: 'Construction and Engineering',
	11: 'Electrical Equipment',
	12: 'Industrial Conglomerates',
	13: 'Machinery',
	14: 'Trading Companies and Distributors',
	15: 'Commercial Services and Supplies',
	16: 'Professional Services',
	17: 'Air Freight and Logistics',
	18: 'Airlines',
	19: 'Marine',
	20: 'Road and Rail',
	21: 'Transportation Infrastructure',
	22: 'Auto Components',
	23: 'Automobiles',
	24: 'Household Durables',
	25: 'Leisure Products',
	26: 'Textiles, Apparel and Luxury Goods',
	27: 'Hotels, Restaurants and Leisure',
	28: 'Diversified Consumer Services',
	29: 'Media',
	30: 'Distributors',
	31: 'Internet and Direct Marketing Retail',
	32: 'Multiline Retail',
	33: 'Specialty Retail',
	34: 'Food and Staples Retailing',
	35: 'Beverages',
	36: 'Food Products',
	37: 'Tobacco',
	38: 'Household Products',
	39: 'Personal Products',
	40: 'Healthcare Equipment and Supplies',
	41: 'Healthcare Providers and Services',
	42: 'Health Care Technology',
	43: 'Biotechnology',
	44: 'Pharmaceuticals',
	45: 'Life Sciences Tools and Services',
	46: 'Banks',
	47: 'Thrifts and Mortgage Finance',
	48: 'Diversified Financial Services',
	49: 'Consumer Finance',
	50: 'Capital Markets',
	51: 'Insurance',
	52: 'Equity Real Estate Investment Trusts (REITs)',
	53: 'Real Estate Management and Development',
	55: 'IT Services',
	56: 'Software',
	57: 'Communications Equipment',
	58: 'Technology Hardware, Storage and Peripherals',
	59: 'Electronic Equipment, Instruments and Components',
	60: 'Semiconductors and Semiconductor Equipment',
	61: 'Diversified Telecommunication Services',
	62: 'Wireless Telecommunication Services',
	63: 'Electric Utilities',
	64: 'Gas Utilities',
	65: 'Multi-Utilities',
	66: 'Water Utilities',
	67: 'Independent Power and Renewable Electricity Producers',
	68: 'Mortgage Real Estate Investment Trusts (REITs)',
	69: 'Entertainment',
	70: 'Interactive Media and Services',
  71: 'Healthcare REITs',
  72: 'Hotel and Resort REITs',
  73: 'Industrial REITs',
  74: 'Office REITs',
  75: 'Residential REITs',
  76: 'Retail REITs',
  77: 'Specialized REITs',
};

const sectors: Record<number, string> = {
	1: 'Energy',
	2: 'Energy',
	3: 'Materials',
	4: 'Materials',
	5: 'Materials',
	6: 'Materials',
	7: 'Materials',
	8: 'Industrials',
	9: 'Industrials',
	10: 'Industrials',
	11: 'Industrials',
	12: 'Industrials',
	13: 'Industrials',
	14: 'Industrials',
	15: 'Industrials',
	16: 'Industrials',
	17: 'Industrials',
	18: 'Industrials',
	19: 'Industrials',
	20: 'Industrials',
	21: 'Industrials',
	22: 'Consumer Discretionary',
	23: 'Consumer Discretionary',
	24: 'Consumer Discretionary',
	25: 'Consumer Discretionary',
	26: 'Consumer Discretionary',
	27: 'Consumer Discretionary',
	28: 'Consumer Discretionary',
	29: 'Communication Services',
	30: 'Consumer Discretionary',
	31: 'Consumer Discretionary',
	32: 'Consumer Discretionary',
	33: 'Consumer Discretionary',
	34: 'Consumer Staples',
	35: 'Consumer Staples',
	36: 'Consumer Staples',
	37: 'Consumer Staples',
	38: 'Consumer Staples',
	39: 'Consumer Staples',
	40: 'Healthcare',
	41: 'Healthcare',
	42: 'Healthcare',
	43: 'Healthcare',
	44: 'Healthcare',
	45: 'Healthcare',
	46: 'Financials',
	47: 'Financials',
	48: 'Financials',
	49: 'Financials',
	50: 'Financials',
	51: 'Financials',
	52: 'Real Estate',
	53: 'Financials',
	55: 'Information Technology',
	56: 'Information Technology',
	57: 'Information Technology',
	58: 'Information Technology',
	59: 'Information Technology',
	60: 'Information Technology',
	61: 'Communication Services',
	62: 'Communication Services',
	63: 'Utilities',
	64: 'Utilities',
	65: 'Utilities',
	66: 'Utilities',
	67: 'Utilities',
	68: 'Financials',
	69: 'Communication Services',
	70: 'Communication Services',
  71: 'Real Estate',
  72: 'Real Estate',
  73: 'Real Estate',
  74: 'Real Estate',
  75: 'Real Estate',
  76: 'Real Estate',
  77: 'Real Estate',
};

const stockExchanges: { [key: string]: string } = {
	NYSE: 'New York Stock Exchange (NYSE)',
	NasdaqGS: 'Nasdaq Global Select (NasdaqGS)',
	SEHK: 'The Stock Exchange of Hong Kong Ltd. (SEHK)',
	TSE: 'The Tokyo Stock Exchange (TSE)',
	SHSE: 'Shanghai Stock Exchange (SHSE)',
	ARCA: 'NYSE Arca (ARCA)',
	SZSE: 'Shenzhen Stock Exchange (SZSE)',
	LSE: 'London Stock Exchange (LSE)',
	ENXTPA: 'Euronext Paris (ENXTPA)',
	XTRA: 'XETRA Trading Platform (XTRA)',
	TSX: 'The Toronto Stock Exchange (TSX)',
	SASE: 'Saudi Arabian Stock Exchange (SASE)',
	SWX: 'SIX Swiss Exchange (SWX)',
	ASX: 'Australian Securities Exchange (ASX)',
	TWSE: 'Taiwan Stock Exchange (TWSE)',
	KOSE: 'Korea Stock Exchange (KOSE)',
	NSEI: 'National Stock Exchange of India (NSEI)',
	BSE: 'Mumbai Stock Exchange (BSE)',
	OM: 'OMX Nordic Exchange Stockholm (OM)',
	ENXTAM: 'Euronext Amsterdam (ENXTAM)',
	NasdaqGM: 'Nasdaq Global Market (NasdaqGM)',
	BOVESPA: 'Bolsa de Valores de Sao Paulo (BOVESPA)',
	BIT: 'Borsa Italiana (BIT)',
	BME: 'Bolsas y Mercados Espanoles (BME)',
	CPSE: 'OMX Nordic Exchange Copenhagen (CPSE)',
	SET: 'The Stock Exchange of Thailand (SET)',
	SGX: 'Singapore Exchange (SGX)',
	MISX: 'Micex - Rts (MISX)',
	IDX: 'Indonesia Stock Exchange (IDX)',
	NasdaqCM: 'Nasdaq Capital Market (NasdaqCM)',
	JSE: 'The Johannesburg Securities Exchange (JSE)',
	BMV: 'Bolsa Mexicana de Valores (BMV)',
	ENXTBR: 'Euronext Brussels (ENXTBR)',
	OB: 'Oslo Bors (OB)',
	KLSE: 'Bursa Malaysia (KLSE)',
	KOSDAQ: 'KOSDAQ (KOSDAQ)',
	HLSE: 'OMX Nordic Exchange Helsinki (HLSE)',
	OTCPK: 'Pink Sheets LLC (OTCPK)',
	ADX: 'Abu Dhabi Securities Exchange (ADX)',
	PSE: 'Philippines Stock Exchange (PSE)',
	TASE: 'The Tel-Aviv Stock Exchange (TASE)',
	TPEX: 'Taipei Exchange (TPEX)',
	HOSE: 'Ho Chi Minh Stock Exchange (HOSE)',
	WSE: 'Warsaw Stock Exchange (WSE)',
	BATS: 'Better Alternative Trading System (BATS)',
	AIM: 'London Stock Exchange AIM Market (AIM)',
	IBSE: 'Borsa Istanbul (BIST) (IBSE)',
	ISE: 'Irish Stock Exchange (ISE)',
	DSM: 'Doha Securities Market (DSM)',
	SNSE: 'Santiago Stock Exchange (SNSE)',
	WBAG: 'Wiener Boerse AG (WBAG)',
	NZSE: 'New Zealand Stock Exchange (NZSE)',
	KWSE: 'Kuwait Stock Exchange (KWSE)',
	DB: 'Deutsche Boerse AG (DB)',
	NYSEAM: 'NYSE MKT LLC (NYSEAM)',
	BVC: 'Bolsa de Valores de Colombia (BVC)',
	DFM: 'Dubai Financial Market (DFM)',
	JASDAQ: 'TSE JASDAQ (JASDAQ)',
	ENXTLS: 'Euronext Lisbon (ENXTLS)',
	TSXV: 'TSX Venture Exchange (TSXV)',
	CBSE: 'Casablanca Stock Exchange (CBSE)',
	BVL: 'Bolsa de Valores de Lima (BVL)',
	CNSX: 'Canadian National Stock Exchange (CNSX)',
	ATSE: 'The Athens Stock Exchange (ATSE)',
	DSE: 'Dhaka Stock Exchange Ltd. (DSE)',
	KASE: 'Pakistan Stock Exchange Limited (KASE)',
	CASE: 'Cairo and Alexandria Stock Exchange (CASE)',
	NGSE: 'Nigerian Stock Exchange (NGSE)',
	BASE: 'Buenos Aires Stock Exchange (BASE)',
	SEP: 'The Stock Exchange Prague Co. Ltd. (SEP)',
	BVB: 'Bucharest Stock Exchange (BVB)',
	BUSE: 'Budapest Stock Exchange (BUSE)',
	HMSE: 'Hamburg Stock Exchange (HMSE)',
	NASE: 'Nairobi Stock Exchange (NASE)',
	BAX: 'Bahrain Stock Exchange (BAX)',
	ASE: 'Amman Stock Exchange (ASE)',
	ZGSE: 'Zagreb Stock Exchange (ZGSE)',
	MSM: 'Muscat Securities Market (MSM)',
	COSE: 'Colombo Stock Exchange (COSE)',
	ICSE: 'OMX Nordic Exchange Iceland (ICSE)',
	BUL: 'Bulgaria Stock Exchange (BUL)',
	CCSE: 'Caracas Stock Exchange (CCSE)',
	TTSE: 'Trinidad & Tobago Stock Exchange (TTSE)',
	HNX: 'Hanoi Stock Exchange (HNX)',
	KAS: 'Kazakhstan Stock Exchange (KAS)',
	'UNQ-ARE': 'Unquoted - United Arab Emirates (UNQ-ARE)',
	MUSE: 'The Stock Exchange of Mauritius Ltd. (MUSE)',
	JMSE: 'The Jamaica Stock Exchange (JMSE)',
	LJSE: 'Ljubljana Stock Exchange (LJSE)',
	BDL: 'Bourse de Luxembourg (BDL)',
	NGM: 'Nordic Growth Market (NGM)',
	Catalist: 'Singapore Exchange Catalist Market (Catalist)',
	BELEX: 'Belgrade Stock Exchange (BELEX)',
	BDB: 'Bourse de Beyrouth (BDB)',
	BRVM: 'Bourse Regionale des Valeurs Mobilieres (BRVM)',
	BVMT: 'Bourse des Valeurs Mobilieres (BVMT)',
	GYSE: 'Guayaquil Stock Exchange (GYSE)',
	BSSE: 'Bratislava Stock Exchange (BSSE)',
	NSEL: 'OMX Nordic Exchange Vilnius (NSEL)',
	NSE: 'Nagoya Stock Exchange (NSE)',
	XKON: 'Korea New Exchange (XKON)',
	UKR: 'PFTS Ukraine Stock Exchange (UKR)',
	MTSE: 'Malta Stock Exchange (MTSE)',
	OTCNO: 'Norway OTC (OTCNO)',
	GHSE: 'Ghana Stock Exchange (GHSE)',
	TLSE: 'OMX Nordic Exchange Tallinn (TLSE)',
	PLSE: 'Palestine Securities Exchange (PLSE)',
	DAR: 'Tanzania Stock Exchange (DAR)',
	CSE: 'Cyprus Stock Exchange (CSE)',
	MUN: 'Boerse Muenchen (MUN)',
	BSM: 'Botswana Share Market (BSM)',
	MAL: 'Malawi Stock Exchange (MAL)',
	OFEX: 'ICAP Securities & Derivatives Exchange (ISDX) (OFEX)',
	NMSE: 'Namibian Stock Exchange (NMSE)',
	DUSE: 'Dusseldorf Stock Exchange (DUSE)',
	SPSE: 'Sapporo Stock Exchange (SPSE)',
	FKSE: 'Fukuoka Stock Exchange (FKSE)',
	BRSE: 'Berne Stock Exchange (BRSE)',
	NSX: 'National Stock Exchange of Australia (NSX)',
	BDM: 'Bolsa de Madrid (BDM)',
	UGSE: 'Uganda Stock Exchange (UGSE)',
	RISE: 'OMX Nordic Exchange Riga (RISE)',
	BER: 'The Bermuda Stock Exchange (BER)',
	LUSE: 'Lusaka Stock Exchange (LUSE)',
	BST: 'Boerse-Stuttgart (BST)',
	OTCCH: 'OTC  - Switzerland (OTCCH)',
	BITE: 'Borsa Italiana ETFplus (BITE)',
	DIFX: 'NASDAQ Dubai Limited (DIFX)',
	RTS: 'Moscow Exchange Classica (RTS)',
	'UNQ-VNM': 'Unquoted - Vietnam (UNQ-VNM)',
	NEOE: 'Aequitas Neo Exchange (NEOE)',
	ZMSE: 'Zimbabwe Stock Exchange (ZMSE)',
	CHIA: 'Chi-X Australia (CHIA)'
};

const countries: {
	text: string;
	indexKey: string;
	abbr: string;
	dataTypeGroup: string;
	numcompanies: string;
}[] = [
	{
		text: 'Afghanistan',
		indexKey: '1',
		abbr: 'AFG',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '1'
	},
	{
		text: 'Anguilla',
		indexKey: '7',
		abbr: 'AIA',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '3'
	},
	{
		text: 'Argentina',
		indexKey: '10',
		abbr: 'ARG',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '86'
	},
	{
		text: 'Australia',
		indexKey: '13',
		abbr: 'AUS',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '2125'
	},
	{
		text: 'Austria',
		indexKey: '14',
		abbr: 'AUT',
		dataTypeGroup: 'Europe',
		numcompanies: '76'
	},
	{
		text: 'Bahamas',
		indexKey: '16',
		abbr: 'BHS',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '7'
	},
	{
		text: 'Bahrain',
		indexKey: '17',
		abbr: 'BHR',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '40'
	},
	{
		text: 'Bangladesh',
		indexKey: '18',
		abbr: 'BGD',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '361'
	},
	{
		text: 'Barbados',
		indexKey: '19',
		abbr: 'BRB',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '6'
	},
	{
		text: 'Belgium',
		indexKey: '21',
		abbr: 'BEL',
		dataTypeGroup: 'Europe',
		numcompanies: '182'
	},
	{
		text: 'Belize',
		indexKey: '22',
		abbr: 'BLZ',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '2'
	},
	{
		text: 'Benin',
		indexKey: '23',
		abbr: 'BEN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Bermuda',
		indexKey: '24',
		abbr: 'BMU',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '101'
	},
	{
		text: 'Bosnia-Herzegovina',
		indexKey: '27',
		abbr: 'BIH',
		dataTypeGroup: 'Europe',
		numcompanies: '1'
	},
	{
		text: 'Botswana',
		indexKey: '28',
		abbr: 'BWA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '22'
	},
	{
		text: 'Brazil',
		indexKey: '30',
		abbr: 'BRA',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '610'
	},
	{
		text: 'Bulgaria',
		indexKey: '32',
		abbr: 'BGR',
		dataTypeGroup: 'Europe',
		numcompanies: '219'
	},
	{
		text: 'Burkina Faso',
		indexKey: '33',
		abbr: 'BFA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '3'
	},
	{
		text: 'Cambodia',
		indexKey: '35',
		abbr: 'KHM',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '1'
	},
	{
		text: 'Canada',
		indexKey: '37',
		abbr: 'CAN',
		dataTypeGroup: 'United States and Canada',
		numcompanies: '4358'
	},
	{
		text: 'Cayman Islands',
		indexKey: '39',
		abbr: 'CYM',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '105'
	},
	{
		text: 'Chile',
		indexKey: '42',
		abbr: 'CHL',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '470'
	},
	{
		text: 'China',
		indexKey: '43',
		abbr: 'CHN',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '6067'
	},
	{
		text: 'Colombia',
		indexKey: '46',
		abbr: 'COL',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '70'
	},
	{
		text: 'Costa Rica',
		indexKey: '50',
		abbr: 'CRI',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '1'
	},
	{
		text: 'Croatia',
		indexKey: '51',
		abbr: 'HRV',
		dataTypeGroup: 'Europe',
		numcompanies: '95'
	},
	{
		text: 'Cyprus',
		indexKey: '53',
		abbr: 'CYP',
		dataTypeGroup: 'Europe',
		numcompanies: '101'
	},
	{
		text: 'Czech Republic',
		indexKey: '54',
		abbr: 'CZE',
		dataTypeGroup: 'Europe',
		numcompanies: '33'
	},
	{
		text: 'Denmark',
		indexKey: '55',
		abbr: 'DNK',
		dataTypeGroup: 'Europe',
		numcompanies: '561'
	},
	{
		text: 'Dominican Republic',
		indexKey: '58',
		abbr: 'DOM',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '5'
	},
	{
		text: 'Ecuador',
		indexKey: '60',
		abbr: 'ECU',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '24'
	},
	{
		text: 'Egypt',
		indexKey: '61',
		abbr: 'EGY',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '216'
	},
	{
		text: 'Estonia',
		indexKey: '64',
		abbr: 'EST',
		dataTypeGroup: 'Europe',
		numcompanies: '25'
	},
	{
		text: 'Falkland Islands',
		indexKey: '66',
		abbr: 'FLK',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '1'
	},
	{
		text: 'Finland',
		indexKey: '69',
		abbr: 'FIN',
		dataTypeGroup: 'Europe',
		numcompanies: '173'
	},
	{
		text: 'France',
		indexKey: '71',
		abbr: 'FRA',
		dataTypeGroup: 'Europe',
		numcompanies: '1073'
	},
	{
		text: 'French Guiana',
		indexKey: '72',
		abbr: 'GUF',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '1'
	},
	{
		text: 'Gabon',
		indexKey: '73',
		abbr: 'GAB',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Gambia',
		indexKey: '74',
		abbr: 'GMB',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Georgia',
		indexKey: '75',
		abbr: 'GEO',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '2'
	},
	{
		text: 'Germany',
		indexKey: '76',
		abbr: 'DEU',
		dataTypeGroup: 'Europe',
		numcompanies: '1052'
	},
	{
		text: 'Ghana',
		indexKey: '77',
		abbr: 'GHA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '30'
	},
	{
		text: 'Gibraltar',
		indexKey: '78',
		abbr: 'GIB',
		dataTypeGroup: 'Europe',
		numcompanies: '5'
	},
	{
		text: 'Greece',
		indexKey: '79',
		abbr: 'GRC',
		dataTypeGroup: 'Europe',
		numcompanies: '189'
	},
	{
		text: 'Greenland',
		indexKey: '80',
		abbr: 'GRL',
		dataTypeGroup: 'Europe',
		numcompanies: '1'
	},
	{
		text: 'Hong Kong',
		indexKey: '90',
		abbr: 'HKG',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '1793'
	},
	{
		text: 'Hungary',
		indexKey: '91',
		abbr: 'HUN',
		dataTypeGroup: 'Europe',
		numcompanies: '72'
	},
	{
		text: 'Iceland',
		indexKey: '92',
		abbr: 'ISL',
		dataTypeGroup: 'Europe',
		numcompanies: '27'
	},
	{
		text: 'India',
		indexKey: '93',
		abbr: 'IND',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '5158'
	},
	{
		text: 'Indonesia',
		indexKey: '94',
		abbr: 'IDN',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '774'
	},
	{
		text: 'Ireland',
		indexKey: '97',
		abbr: 'IRL',
		dataTypeGroup: 'Europe',
		numcompanies: '310'
	},
	{
		text: 'Israel',
		indexKey: '98',
		abbr: 'ISR',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '982'
	},
	{
		text: 'Italy',
		indexKey: '99',
		abbr: 'ITA',
		dataTypeGroup: 'Europe',
		numcompanies: '397'
	},
	{
		text: 'Ivory Coast',
		indexKey: '100',
		abbr: 'CIV',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '36'
	},
	{
		text: 'Jamaica',
		indexKey: '101',
		abbr: 'JAM',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '77'
	},
	{
		text: 'Japan',
		indexKey: '102',
		abbr: 'JPN',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '4166'
	},
	{
		text: 'Jordan',
		indexKey: '103',
		abbr: 'JOR',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '171'
	},
	{
		text: 'Kazakhstan',
		indexKey: '104',
		abbr: 'KAZ',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '42'
	},
	{
		text: 'Kenya',
		indexKey: '105',
		abbr: 'KEN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '57'
	},
	{
		text: 'Kuwait',
		indexKey: '107',
		abbr: 'KWT',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '159'
	},
	{
		text: 'Kyrgyzstan',
		indexKey: '108',
		abbr: 'KGZ',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '1'
	},
	{
		text: 'Latvia',
		indexKey: '110',
		abbr: 'LVA',
		dataTypeGroup: 'Europe',
		numcompanies: '18'
	},
	{
		text: 'Lebanon',
		indexKey: '111',
		abbr: 'LBN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '10'
	},
	{
		text: 'Liechtenstein',
		indexKey: '115',
		abbr: 'LIE',
		dataTypeGroup: 'Europe',
		numcompanies: '2'
	},
	{
		text: 'Lithuania',
		indexKey: '116',
		abbr: 'LTU',
		dataTypeGroup: 'Europe',
		numcompanies: '32'
	},
	{
		text: 'Luxembourg',
		indexKey: '117',
		abbr: 'LUX',
		dataTypeGroup: 'Europe',
		numcompanies: '229'
	},
	{
		text: 'Macau',
		indexKey: '118',
		abbr: 'MAC',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '19'
	},
	{
		text: 'Macedonia',
		indexKey: '119',
		abbr: 'MKD',
		dataTypeGroup: 'Europe',
		numcompanies: '6'
	},
	{
		text: 'Malawi',
		indexKey: '121',
		abbr: 'MWI',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '15'
	},
	{
		text: 'Malaysia',
		indexKey: '122',
		abbr: 'MYS',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '1044'
	},
	{
		text: 'Mali',
		indexKey: '124',
		abbr: 'MLI',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Malta',
		indexKey: '125',
		abbr: 'MLT',
		dataTypeGroup: 'Europe',
		numcompanies: '45'
	},
	{
		text: 'Mauritius',
		indexKey: '129',
		abbr: 'MUS',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '102'
	},
	{
		text: 'Mexico',
		indexKey: '131',
		abbr: 'MEX',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '174'
	},
	{
		text: 'Monaco',
		indexKey: '134',
		abbr: 'MCO',
		dataTypeGroup: 'Europe',
		numcompanies: '10'
	},
	{
		text: 'Mongolia',
		indexKey: '135',
		abbr: 'MNG',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '4'
	},
	{
		text: 'Morocco',
		indexKey: '137',
		abbr: 'MAR',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '72'
	},
	{
		text: 'Mozambique',
		indexKey: '138',
		abbr: 'MOZ',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Myanmar',
		indexKey: '139',
		abbr: 'MMR',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '2'
	},
	{
		text: 'Namibia',
		indexKey: '140',
		abbr: 'NAM',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '14'
	},
	{
		text: 'Netherlands',
		indexKey: '143',
		abbr: 'NLD',
		dataTypeGroup: 'Europe',
		numcompanies: '168'
	},
	{
		text: 'Netherlands Antilles',
		indexKey: '144',
		abbr: 'ANT',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '4'
	},
	{
		text: 'New Zealand',
		indexKey: '147',
		abbr: 'NZL',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '178'
	},
	{
		text: 'Niger',
		indexKey: '149',
		abbr: 'NER',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Nigeria',
		indexKey: '150',
		abbr: 'NGA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '162'
	},
	{
		text: 'Norway',
		indexKey: '154',
		abbr: 'NOR',
		dataTypeGroup: 'Europe',
		numcompanies: '325'
	},
	{
		text: 'Oman',
		indexKey: '155',
		abbr: 'OMN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '110'
	},
	{
		text: 'Pakistan',
		indexKey: '156',
		abbr: 'PAK',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '462'
	},
	{
		text: 'Panama',
		indexKey: '158',
		abbr: 'PAN',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '3'
	},
	{
		text: 'Papua New Guinea',
		indexKey: '159',
		abbr: 'PNG',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '5'
	},
	{
		text: 'Peru',
		indexKey: '161',
		abbr: 'PER',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '131'
	},
	{
		text: 'Philippines',
		indexKey: '162',
		abbr: 'PHL',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '263'
	},
	{
		text: 'Poland',
		indexKey: '164',
		abbr: 'POL',
		dataTypeGroup: 'Europe',
		numcompanies: '755'
	},
	{
		text: 'Portugal',
		indexKey: '166',
		abbr: 'PRT',
		dataTypeGroup: 'Europe',
		numcompanies: '51'
	},
	{
		text: 'Qatar',
		indexKey: '168',
		abbr: 'QAT',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '51'
	},
	{
		text: 'Reunion',
		indexKey: '169',
		abbr: 'REU',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Romania',
		indexKey: '170',
		abbr: 'ROU',
		dataTypeGroup: 'Europe',
		numcompanies: '92'
	},
	{
		text: 'Russia',
		indexKey: '171',
		abbr: 'RUS',
		dataTypeGroup: 'Europe',
		numcompanies: '234'
	},
	{
		text: 'Rwanda',
		indexKey: '172',
		abbr: 'RWA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '1'
	},
	{
		text: 'Saint Lucia',
		indexKey: '174',
		abbr: 'LCA',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '4'
	},
	{
		text: 'Saudi Arabia',
		indexKey: '178',
		abbr: 'SAU',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '211'
	},
	{
		text: 'Senegal',
		indexKey: '179',
		abbr: 'SEN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '4'
	},
	{
		text: 'Singapore',
		indexKey: '182',
		abbr: 'SGP',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '688'
	},
	{
		text: 'Slovakia',
		indexKey: '183',
		abbr: 'SVK',
		dataTypeGroup: 'Europe',
		numcompanies: '25'
	},
	{
		text: 'Slovenia',
		indexKey: '184',
		abbr: 'SVN',
		dataTypeGroup: 'Europe',
		numcompanies: '72'
	},
	{
		text: 'South Africa',
		indexKey: '187',
		abbr: 'ZAF',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '338'
	},
	{
		text: 'South Korea',
		indexKey: '188',
		abbr: 'KOR',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '2909'
	},
	{
		text: 'Spain',
		indexKey: '189',
		abbr: 'ESP',
		dataTypeGroup: 'Europe',
		numcompanies: '939'
	},
	{
		text: 'Sri Lanka',
		indexKey: '190',
		abbr: 'LKA',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '277'
	},
	{
		text: 'Sudan',
		indexKey: '191',
		abbr: 'SDN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '2'
	},
	{
		text: 'Suriname',
		indexKey: '192',
		abbr: 'SUR',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '1'
	},
	{
		text: 'Sweden',
		indexKey: '194',
		abbr: 'SWE',
		dataTypeGroup: 'Europe',
		numcompanies: '904'
	},
	{
		text: 'Switzerland',
		indexKey: '195',
		abbr: 'CHE',
		dataTypeGroup: 'Europe',
		numcompanies: '357'
	},
	{
		text: 'Taiwan',
		indexKey: '198',
		abbr: 'TWN',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '2192'
	},
	{
		text: 'Tanzania',
		indexKey: '199',
		abbr: 'TZA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '24'
	},
	{
		text: 'Thailand',
		indexKey: '200',
		abbr: 'THA',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '830'
	},
	{
		text: 'Togo',
		indexKey: '201',
		abbr: 'TGO',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '2'
	},
	{
		text: 'Trinidad & Tobago',
		indexKey: '204',
		abbr: 'TTO',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '24'
	},
	{
		text: 'Tunisia',
		indexKey: '205',
		abbr: 'TUN',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '81'
	},
	{
		text: 'Turkey',
		indexKey: '206',
		abbr: 'TUR',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '421'
	},
	{
		text: 'Uganda',
		indexKey: '209',
		abbr: 'UGA',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '9'
	},
	{
		text: 'Ukraine',
		indexKey: '210',
		abbr: 'UKR',
		dataTypeGroup: 'Europe',
		numcompanies: '46'
	},
	{
		text: 'United Arab Emirates',
		indexKey: '211',
		abbr: 'ARE',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '135'
	},
	{
		text: 'United Kingdom',
		indexKey: '212',
		abbr: 'GBR',
		dataTypeGroup: 'Europe',
		numcompanies: '2209'
	},
	{
		text: 'United States',
		indexKey: '213',
		abbr: 'USA',
		dataTypeGroup: 'United States and Canada',
		numcompanies: '12370'
	},
	{
		text: 'Uruguay',
		indexKey: '214',
		abbr: 'URY',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '2'
	},
	{
		text: 'Venezuela',
		indexKey: '218',
		abbr: 'VEN',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '31'
	},
	{
		text: 'Vietnam',
		indexKey: '219',
		abbr: 'VNM',
		dataTypeGroup: 'Asia / Pacific',
		numcompanies: '885'
	},
	{
		text: 'British Virgin Islands',
		indexKey: '220',
		abbr: 'VGB',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '34'
	},
	{
		text: 'Zambia',
		indexKey: '227',
		abbr: 'ZMB',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '21'
	},
	{
		text: 'Zimbabwe',
		indexKey: '228',
		abbr: 'ZWE',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '9'
	},
	{
		text: 'Turks & Caicos Islands',
		indexKey: '235',
		abbr: 'TCA',
		dataTypeGroup: 'Latin America and Caribbean',
		numcompanies: '1'
	},
	{
		text: 'Serbia',
		indexKey: '236',
		abbr: 'SRB',
		dataTypeGroup: 'Europe',
		numcompanies: '143'
	},
	{
		text: 'Montenegro',
		indexKey: '238',
		abbr: 'MNE',
		dataTypeGroup: 'Europe',
		numcompanies: '1'
	},
	{
		text: 'Isle of Man',
		indexKey: '239',
		abbr: 'IMN',
		dataTypeGroup: 'Europe',
		numcompanies: '18'
	},
	{
		text: 'Palestinian Authority',
		indexKey: '240',
		abbr: 'PSE',
		dataTypeGroup: 'Africa / Middle East',
		numcompanies: '44'
	},
	{
		text: 'Guernsey',
		indexKey: '244',
		abbr: 'GGY',
		dataTypeGroup: 'Europe',
		numcompanies: '50'
	},
	{
		text: 'Jersey',
		indexKey: '245',
		abbr: 'JEY',
		dataTypeGroup: 'Europe',
		numcompanies: '60'
	}
];

export { countries, stockExchanges, sectors, industries };
