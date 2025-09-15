
export function generateYahooTicker(ticker: string, exchangesymbol: string | null): string | null {
  if (!ticker) return '';
  if (!exchangesymbol) return null;

  const upperExchange = exchangesymbol.toUpperCase();
  let yahooTicker = ticker;

  switch (upperExchange) {
    case 'ARCA':
    case 'OTCPK':
    case 'BATS':
    case 'NASDAQGS':
    case 'NASDAQCM':
    case 'NASDAQGM':
    case 'NYSEAM':
    case 'NYSE':
      return ticker;

    case 'AIM':
    case 'LSE':
      yahooTicker = ticker + '.L';
      break;

    case 'TSX':
      yahooTicker = ticker + '.TO';
      break;

    case 'TSXV':
      yahooTicker = ticker + '.V';
      break;

    case 'CPSE':
      yahooTicker = ticker + '.CO';
      break;

    case 'HLSE':
      yahooTicker = ticker + '.HE';
      break;

    case 'ENXTPA':
      yahooTicker = ticker + '.PA';
      break;

    case 'DB':
    case 'XTRA':
      yahooTicker = ticker + '.DE';
      break;

    case 'ENXTAM':
      yahooTicker = ticker + '.AS';
      break;

    case 'OB':
      yahooTicker = ticker + '.OL';
      break;

    case 'WSE':
      yahooTicker = ticker + '.WA';
      break;

    case 'KOSDAQ':
    case 'XKON':
      yahooTicker = (ticker.startsWith('A') ? ticker.substring(1) : ticker) + '.KQ';
      break;

    case 'KOSE':
      yahooTicker = (ticker.startsWith('A') ? ticker.substring(1) : ticker) + '.KS';
      break;

    case 'OFEX':
      yahooTicker = ticker + '.AQ';
      break;

    case 'TSE':
    case 'NSE':
      yahooTicker = ticker + '.T';
      break;

    case 'FKSE':
      yahooTicker = ticker + '.F';
      break;

    case 'SPSE':
      yahooTicker = ticker + '.S';
      break;

    case 'ASX':
    case 'NSX':
      yahooTicker = ticker + '.AX';
      break;

    case 'BIT':
      yahooTicker = ticker + '.MI';
      break;

    case 'OM':
    case 'XSAT':
    case 'NGM':
      yahooTicker = ticker + '.ST';
      break;

    case 'CNSX':
      yahooTicker = ticker + '.CN';
      break;

    case 'ENXTBR':
      yahooTicker = ticker + '.BR';
      break;

    case 'WBAG':
      yahooTicker = ticker + '.VI';
      break;

    case 'NZSE':
      yahooTicker = ticker + '.NZ';
      break;

    case 'SWX':
    case 'BRSE':
      yahooTicker = ticker + '.SW';
      break;

    case 'TASE':
      yahooTicker = ticker + '.TA';
      break;

    case 'ATSE':
      yahooTicker = ticker + '.AT';
      break;

    case 'BDM':
      yahooTicker = ticker + '.MC';
      break;

    case 'BST':
      yahooTicker = ticker + '.SG';
      break;

    case 'CATALIST':
    case 'SGX':
      yahooTicker = ticker + '.SI';
      break;

    case 'DUSE':
      yahooTicker = ticker + '.DU';
      break;

    case 'ENXTLS':
      yahooTicker = ticker + '.LS';
      break;

    case 'HMSE':
      yahooTicker = ticker + '.HM';
      break;

    case 'HNSE':
      yahooTicker = ticker + '.HA';
      break;

    case 'ICSE':
      yahooTicker = ticker + '.IC';
      break;

    case 'ISE':
      yahooTicker = ticker + '.IR';
      break;

    case 'KLSE':
      yahooTicker = ticker + '.KL';
      break;

    case 'MUN':
      yahooTicker = ticker + '.MU';
      break;

    case 'NEOE':
      yahooTicker = ticker + '.NE';
      break;

    case 'BASE':
      yahooTicker = ticker + '.BA';
      break;

    case 'BOVESPA':
      yahooTicker = ticker + '.SA';
      break;

    case 'SNSE':
      yahooTicker = ticker + '.SN';
      break;

    case 'SHSE':
      yahooTicker = ticker + '.SS';
      break;

    case 'SZSE':
      yahooTicker = ticker + '.SZ';
      break;

    case 'SEHK':
      yahooTicker = ticker + '.HK';
      break;

    case 'BMV':
      yahooTicker = ticker + '.MX';
      break;

    case 'TPEX':
      yahooTicker = ticker + '.TWO';
      break;

    case 'TWSE':
      yahooTicker = ticker + '.TW';
      break;

    case 'IBSE':
      yahooTicker = ticker + '.IS';
      break;

    case 'BME':
      yahooTicker = ticker + '.MC';
      break;

    default:
      return null;
  }

  // Replace spaces with dashes
  yahooTicker = yahooTicker.replace(/ /g, '-');

  // Replace double dots with single dots
  yahooTicker = yahooTicker.replace(/\.\./g, '.');

  return yahooTicker;
}