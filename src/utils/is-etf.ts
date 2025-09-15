export function isETF(companyName: string, simpleindustryid: number | null): boolean {
  // Check if the record should be marked as an ETF
  if ((simpleindustryid === 50 || simpleindustryid === null)) {
    const name = companyName.toLowerCase();

    const etfPatterns = [
      ' etf',
      ' fund',
      ' trust',
      'direxion',
      'microsectors',
      'etracs',
      'etn',
      'ishares',
      'etf trust',
      'proshares',
      ' etf',
      'ifreeeetf',
      'amundi index'
    ];

    return etfPatterns.some(pattern => name.includes(pattern));
  }

  return false;
}