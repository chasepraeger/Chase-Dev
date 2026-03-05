export const SECTORS = [
  { id: 'payments', label: 'Payments', color: '#2563EB', bg: '#EFF6FF' },
  { id: 'banking', label: 'Neobanking', color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'lending', label: 'Lending & Credit', color: '#0891B2', bg: '#ECFEFF' },
  { id: 'insurtech', label: 'InsurTech', color: '#059669', bg: '#ECFDF5' },
  { id: 'wealthtech', label: 'WealthTech', color: '#D97706', bg: '#FFFBEB' },
  { id: 'b2b', label: 'B2B Infrastructure', color: '#DC2626', bg: '#FEF2F2' },
  { id: 'crypto', label: 'Crypto & Blockchain', color: '#9333EA', bg: '#FDF4FF' },
  { id: 'regtech', label: 'RegTech & Compliance', color: '#0D9488', bg: '#F0FDFA' },
]

export const STOCKS = [
  // Payments
  { ticker: 'V', name: 'Visa Inc.', sector: 'payments', marketCap: 531.2, price: 275.40, change: 1.2, evRevenue: 16.8, evEbitda: 24.1, pe: 31.2, psRatio: 15.9, revenueGrowth: 9.4, grossMargin: 81.2, revenue: 33.5, ebitda: 22.0, ntmRevGrowth: 10.2 },
  { ticker: 'MA', name: 'Mastercard Inc.', sector: 'payments', marketCap: 434.7, price: 471.20, change: 0.8, evRevenue: 17.2, evEbitda: 27.3, pe: 35.8, psRatio: 16.4, revenueGrowth: 12.8, grossMargin: 79.4, revenue: 25.1, ebitda: 15.8, ntmRevGrowth: 13.1 },
  { ticker: 'PYPL', name: 'PayPal Holdings', sector: 'payments', marketCap: 68.4, price: 62.30, change: -0.9, evRevenue: 2.3, evEbitda: 10.1, pe: 15.4, psRatio: 2.2, revenueGrowth: 8.2, grossMargin: 45.7, revenue: 29.8, ebitda: 6.8, ntmRevGrowth: 7.4 },
  { ticker: 'SQ', name: 'Block Inc.', sector: 'payments', marketCap: 43.2, price: 72.80, change: -1.4, evRevenue: 1.8, evEbitda: 18.9, pe: 28.7, psRatio: 1.7, revenueGrowth: 15.6, grossMargin: 38.2, revenue: 24.1, ebitda: 2.3, ntmRevGrowth: 14.8 },
  { ticker: 'FIS', name: 'Fidelity Natl Info', sector: 'payments', marketCap: 39.8, price: 65.40, change: 0.3, evRevenue: 3.1, evEbitda: 8.4, pe: 14.2, psRatio: 2.9, revenueGrowth: 3.1, grossMargin: 34.8, revenue: 14.9, ebitda: 5.6, ntmRevGrowth: 4.2 },
  { ticker: 'GPN', name: 'Global Payments', sector: 'payments', marketCap: 24.6, price: 88.70, change: -0.5, evRevenue: 3.4, evEbitda: 9.2, pe: 12.8, psRatio: 3.1, revenueGrowth: 5.4, grossMargin: 57.2, revenue: 9.2, ebitda: 3.6, ntmRevGrowth: 6.1 },
  { ticker: 'ADYEN', name: 'Adyen NV', sector: 'payments', marketCap: 42.1, price: 1284.50, change: 2.1, evRevenue: 18.4, evEbitda: 38.2, pe: 52.3, psRatio: 17.6, revenueGrowth: 22.4, grossMargin: 61.8, revenue: 2.3, ebitda: 1.1, ntmRevGrowth: 24.1 },
  { ticker: 'AFRM', name: 'Affirm Holdings', sector: 'payments', marketCap: 16.8, price: 52.40, change: 3.2, evRevenue: 7.4, evEbitda: null, pe: null, psRatio: 6.9, revenueGrowth: 46.8, grossMargin: 51.3, revenue: 2.3, ebitda: -0.4, ntmRevGrowth: 35.2 },
  { ticker: 'SSNC', name: 'SS&C Technologies', sector: 'payments', marketCap: 18.2, price: 73.20, change: 0.1, evRevenue: 4.8, evEbitda: 11.2, pe: 18.6, psRatio: 4.4, revenueGrowth: 6.2, grossMargin: 52.1, revenue: 5.7, ebitda: 2.4, ntmRevGrowth: 5.8 },

  // Neobanking
  { ticker: 'NU', name: 'Nu Holdings', sector: 'banking', marketCap: 62.4, price: 12.84, change: 2.8, evRevenue: 9.2, evEbitda: 28.4, pe: 38.7, psRatio: 8.7, revenueGrowth: 58.2, grossMargin: 43.1, revenue: 8.0, ebitda: 2.2, ntmRevGrowth: 42.1 },
  { ticker: 'SOFI', name: 'SoFi Technologies', sector: 'banking', marketCap: 9.8, price: 8.72, change: -1.2, evRevenue: 3.1, evEbitda: null, pe: null, psRatio: 2.9, revenueGrowth: 28.4, grossMargin: 72.8, revenue: 2.5, ebitda: -0.1, ntmRevGrowth: 22.3 },
  { ticker: 'DAVE', name: 'Dave Inc.', sector: 'banking', marketCap: 0.8, price: 78.40, change: 4.1, evRevenue: 2.2, evEbitda: 14.8, pe: null, psRatio: 2.0, revenueGrowth: 21.3, grossMargin: 68.2, revenue: 0.4, ebitda: 0.05, ntmRevGrowth: 18.7 },
  { ticker: 'MQ', name: 'Marqeta Inc.', sector: 'banking', marketCap: 2.9, price: 4.82, change: -0.8, evRevenue: 2.8, evEbitda: null, pe: null, psRatio: 2.6, revenueGrowth: 18.4, grossMargin: 44.2, revenue: 1.1, ebitda: -0.2, ntmRevGrowth: 15.6 },
  { ticker: 'MELI', name: 'MercadoLibre', sector: 'banking', marketCap: 98.4, price: 1962.40, change: 1.6, evRevenue: 5.8, evEbitda: 26.8, pe: 42.1, psRatio: 5.4, revenueGrowth: 37.2, grossMargin: 52.4, revenue: 18.4, ebitda: 4.0, ntmRevGrowth: 32.4 },

  // Lending & Credit
  { ticker: 'UPST', name: 'Upstart Holdings', sector: 'lending', marketCap: 4.2, price: 38.60, change: 5.4, evRevenue: 4.8, evEbitda: null, pe: null, psRatio: 4.4, revenueGrowth: 24.2, grossMargin: 82.4, revenue: 0.9, ebitda: -0.1, ntmRevGrowth: 32.1 },
  { ticker: 'LC', name: 'LendingClub Corp', sector: 'lending', marketCap: 1.1, price: 10.84, change: -0.4, evRevenue: 1.2, evEbitda: 6.8, pe: 11.2, psRatio: 1.1, revenueGrowth: -12.4, grossMargin: 62.1, revenue: 0.84, ebitda: 0.16, ntmRevGrowth: 8.4 },
  { ticker: 'NAVI', name: 'Navient Corp', sector: 'lending', marketCap: 1.4, price: 11.20, change: -1.8, evRevenue: 2.1, evEbitda: null, pe: 5.4, psRatio: 1.9, revenueGrowth: -8.2, grossMargin: 38.4, revenue: 1.2, ebitda: null, ntmRevGrowth: -4.1 },
  { ticker: 'CACC', name: 'Credit Acceptance', sector: 'lending', marketCap: 6.8, price: 472.40, change: 0.9, evRevenue: 5.8, evEbitda: null, pe: 18.4, psRatio: 5.4, revenueGrowth: 8.4, grossMargin: 71.2, revenue: 2.1, ebitda: null, ntmRevGrowth: 7.8 },
  { ticker: 'OMF', name: 'OneMain Financial', sector: 'lending', marketCap: 4.8, price: 40.20, change: 1.2, evRevenue: 3.8, evEbitda: null, pe: 9.8, psRatio: 3.4, revenueGrowth: 6.2, grossMargin: 58.4, revenue: 2.4, ebitda: null, ntmRevGrowth: 5.4 },
  { ticker: 'ENOVA', name: 'Enova International', sector: 'lending', marketCap: 1.8, price: 57.40, change: 2.1, evRevenue: 1.8, evEbitda: null, pe: 12.4, psRatio: 1.6, revenueGrowth: 22.4, grossMargin: 59.8, revenue: 0.64, ebitda: null, ntmRevGrowth: 18.2 },

  // InsurTech
  { ticker: 'LMND', name: 'Lemonade Inc.', sector: 'insurtech', marketCap: 1.6, price: 22.40, change: 3.8, evRevenue: 3.2, evEbitda: null, pe: null, psRatio: 3.0, revenueGrowth: 22.1, grossMargin: 24.8, revenue: 0.48, ebitda: -0.19, ntmRevGrowth: 28.4 },
  { ticker: 'ROOT', name: 'Root Inc.', sector: 'insurtech', marketCap: 0.9, price: 68.20, change: -2.1, evRevenue: 1.1, evEbitda: null, pe: null, psRatio: 1.0, revenueGrowth: 68.4, grossMargin: -2.4, revenue: 0.72, ebitda: -0.08, ntmRevGrowth: 42.1 },
  { ticker: 'HIPO', name: 'Hippo Holdings', sector: 'insurtech', marketCap: 0.4, price: 14.80, change: 1.2, evRevenue: 1.8, evEbitda: null, pe: null, psRatio: 1.6, revenueGrowth: 18.2, grossMargin: 12.4, revenue: 0.31, ebitda: -0.09, ntmRevGrowth: 22.8 },
  { ticker: 'OSCR', name: 'Oscar Health', sector: 'insurtech', marketCap: 4.2, price: 16.40, change: -0.6, evRevenue: 0.8, evEbitda: null, pe: null, psRatio: 0.7, revenueGrowth: 48.2, grossMargin: 14.8, revenue: 4.8, ebitda: -0.42, ntmRevGrowth: 38.4 },
  { ticker: 'GOCO', name: 'GoHealth Inc.', sector: 'insurtech', marketCap: 0.3, price: 7.40, change: -1.8, evRevenue: 1.4, evEbitda: 8.4, pe: null, psRatio: 1.2, revenueGrowth: -14.2, grossMargin: 48.2, revenue: 0.72, ebitda: 0.12, ntmRevGrowth: -8.4 },

  // WealthTech
  { ticker: 'HOOD', name: 'Robinhood Markets', sector: 'wealthtech', marketCap: 17.4, price: 19.80, change: 4.2, evRevenue: 8.4, evEbitda: 28.4, pe: null, psRatio: 7.8, revenueGrowth: 28.4, grossMargin: 82.4, revenue: 2.1, ebitda: 0.6, ntmRevGrowth: 22.1 },
  { ticker: 'SCHW', name: 'Charles Schwab', sector: 'wealthtech', marketCap: 131.2, price: 72.40, change: 0.4, evRevenue: 6.8, evEbitda: 14.2, pe: 24.8, psRatio: 6.2, revenueGrowth: -10.2, grossMargin: 58.4, revenue: 18.8, ebitda: 9.2, ntmRevGrowth: 8.4 },
  { ticker: 'LPLA', name: 'LPL Financial', sector: 'wealthtech', marketCap: 21.4, price: 268.40, change: 1.8, evRevenue: 3.4, evEbitda: 16.8, pe: 22.4, psRatio: 3.1, revenueGrowth: 18.4, grossMargin: 28.4, revenue: 10.2, ebitda: 2.1, ntmRevGrowth: 14.8 },
  { ticker: 'MKTX', name: 'MarketAxess Holdings', sector: 'wealthtech', marketCap: 7.8, price: 208.40, change: -0.8, evRevenue: 9.8, evEbitda: 22.4, pe: 32.4, psRatio: 9.2, revenueGrowth: 8.4, grossMargin: 62.4, revenue: 0.76, ebitda: 0.33, ntmRevGrowth: 10.2 },
  { ticker: 'IBKR', name: 'Interactive Brokers', sector: 'wealthtech', marketCap: 67.4, price: 148.40, change: 0.6, evRevenue: 8.4, evEbitda: 16.8, pe: 22.8, psRatio: 7.8, revenueGrowth: 24.8, grossMargin: 74.2, revenue: 5.2, ebitda: 3.4, ntmRevGrowth: 18.4 },

  // B2B Infrastructure
  { ticker: 'FISV', name: 'Fiserv Inc.', sector: 'b2b', marketCap: 94.8, price: 168.40, change: 0.2, evRevenue: 6.8, evEbitda: 14.2, pe: 20.4, psRatio: 6.2, revenueGrowth: 7.8, grossMargin: 64.8, revenue: 19.2, ebitda: 9.2, ntmRevGrowth: 8.4 },
  { ticker: 'NCNO', name: 'nCino Inc.', sector: 'b2b', marketCap: 3.8, price: 28.40, change: -0.4, evRevenue: 6.8, evEbitda: null, pe: null, psRatio: 6.4, revenueGrowth: 14.8, grossMargin: 62.4, revenue: 0.54, ebitda: -0.04, ntmRevGrowth: 12.4 },
  { ticker: 'OSIS', name: 'Open Lending', sector: 'b2b', marketCap: 0.9, price: 7.20, change: -1.2, evRevenue: 4.2, evEbitda: 8.4, pe: 14.8, psRatio: 3.8, revenueGrowth: -18.4, grossMargin: 82.4, revenue: 0.18, ebitda: 0.09, ntmRevGrowth: 8.4 },
  { ticker: 'TOST', name: 'Toast Inc.', sector: 'b2b', marketCap: 13.8, price: 22.40, change: 1.4, evRevenue: 3.8, evEbitda: null, pe: null, psRatio: 3.4, revenueGrowth: 28.4, grossMargin: 24.8, revenue: 4.0, ebitda: -0.08, ntmRevGrowth: 22.4 },
  { ticker: 'BILL', name: 'BILL Holdings', sector: 'b2b', marketCap: 5.8, price: 56.40, change: 2.8, evRevenue: 4.8, evEbitda: 28.4, pe: null, psRatio: 4.4, revenueGrowth: 16.8, grossMargin: 84.8, revenue: 1.3, ebitda: 0.2, ntmRevGrowth: 14.2 },
  { ticker: 'FLYW', name: 'Flywire Corp', sector: 'b2b', marketCap: 1.6, price: 13.80, change: -0.8, evRevenue: 3.8, evEbitda: null, pe: null, psRatio: 3.4, revenueGrowth: 22.4, grossMargin: 62.4, revenue: 0.42, ebitda: -0.02, ntmRevGrowth: 18.8 },

  // Crypto & Blockchain
  { ticker: 'COIN', name: 'Coinbase Global', sector: 'crypto', marketCap: 56.4, price: 218.40, change: 6.8, evRevenue: 9.8, evEbitda: 18.4, pe: null, psRatio: 8.4, revenueGrowth: 104.8, grossMargin: 84.2, revenue: 6.4, ebitda: 3.1, ntmRevGrowth: 28.4 },
  { ticker: 'MSTR', name: 'MicroStrategy', sector: 'crypto', marketCap: 42.8, price: 322.40, change: 8.4, evRevenue: null, evEbitda: null, pe: null, psRatio: null, revenueGrowth: 2.8, grossMargin: 76.2, revenue: 0.48, ebitda: -0.12, ntmRevGrowth: 4.2 },
  { ticker: 'MARA', name: 'Marathon Digital', sector: 'crypto', marketCap: 5.8, price: 17.40, change: 4.2, evRevenue: 8.4, evEbitda: null, pe: null, psRatio: 7.2, revenueGrowth: 228.4, grossMargin: 48.2, revenue: 0.68, ebitda: -0.28, ntmRevGrowth: 42.4 },
  { ticker: 'CLSK', name: 'CleanSpark Inc.', sector: 'crypto', marketCap: 1.9, price: 10.40, change: 3.8, evRevenue: 4.2, evEbitda: null, pe: null, psRatio: 3.8, revenueGrowth: 168.4, grossMargin: 32.4, revenue: 0.38, ebitda: -0.12, ntmRevGrowth: 64.8 },
  { ticker: 'RIOT', name: 'Riot Platforms', sector: 'crypto', marketCap: 2.8, price: 9.80, change: 3.4, evRevenue: 5.8, evEbitda: null, pe: null, psRatio: 5.2, revenueGrowth: 42.8, grossMargin: 28.4, revenue: 0.28, ebitda: -0.18, ntmRevGrowth: 38.4 },

  // RegTech & Compliance
  { ticker: 'PCOR', name: 'Procore Technologies', sector: 'regtech', marketCap: 11.8, price: 48.40, change: 1.4, evRevenue: 6.4, evEbitda: null, pe: null, psRatio: 5.8, revenueGrowth: 18.4, grossMargin: 81.2, revenue: 1.1, ebitda: -0.08, ntmRevGrowth: 14.8 },
  { ticker: 'VERI', name: 'Veritiv Corp', sector: 'regtech', marketCap: 1.2, price: 48.20, change: -0.4, evRevenue: 0.4, evEbitda: 4.8, pe: 8.4, psRatio: 0.3, revenueGrowth: -14.8, grossMargin: 22.4, revenue: 7.8, ebitda: 0.65, ntmRevGrowth: -8.4 },
  { ticker: 'EVBG', name: 'Everbridge Inc.', sector: 'regtech', marketCap: 1.4, price: 26.40, change: 0.8, evRevenue: 3.8, evEbitda: null, pe: null, psRatio: 3.4, revenueGrowth: 8.4, grossMargin: 68.4, revenue: 0.42, ebitda: -0.04, ntmRevGrowth: 6.2 },
  { ticker: 'ALRM', name: 'Alarm.com Holdings', sector: 'regtech', marketCap: 1.8, price: 52.40, change: 0.2, evRevenue: 3.2, evEbitda: 18.4, pe: 28.4, psRatio: 2.8, revenueGrowth: 12.4, grossMargin: 64.8, revenue: 0.86, ebitda: 0.15, ntmRevGrowth: 10.8 },
]

export const getSectorColor = (sectorId) => {
  const sector = SECTORS.find(s => s.id === sectorId)
  return sector ? { color: sector.color, bg: sector.bg } : { color: '#6B7280', bg: '#F9FAFB' }
}

export const getSectorLabel = (sectorId) => {
  const sector = SECTORS.find(s => s.id === sectorId)
  return sector ? sector.label : sectorId
}

export const formatMultiple = (val, suffix = 'x') => {
  if (val === null || val === undefined) return '—'
  return `${val.toFixed(1)}${suffix}`
}

export const formatPercent = (val) => {
  if (val === null || val === undefined) return '—'
  return `${val > 0 ? '+' : ''}${val.toFixed(1)}%`
}

export const formatMarketCap = (val) => {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}T`
  if (val >= 1) return `$${val.toFixed(1)}B`
  return `$${(val * 1000).toFixed(0)}M`
}
