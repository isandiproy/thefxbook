export interface Trade {
  id: string
  pair: string
  type: 'buy' | 'sell'
  entry: number
  exit: number
  sl: number | null
  tp: number | null
  lots: number
  pnl: number
  pips: number
  rr: number | null
  tf: string
  date: string
  closeDate: string
  setup: string
  session: string
  notes: string
  bias: string
  htf: string
  preAnalysis: string
  riskAmt: string
  confluence: string
  expectation: string
  postReview: string
  lessons: string
  wentWell: string
  improve: string
  exitReason: string
  chartPattern: string
  emotions: string[]
  execRating: number
  overallRating: number
  checklistScore: number
  checklistTotal: number
  screenshots: string[]
  result: 'WIN' | 'LOSS' | 'BE'
}

export interface User {
  name: string
  email: string
  pass: string
  createdAt: string
  trades: Trade[]
}

export interface InstrumentSpec {
  contractSize: number
  pipSize: number
  pipDecimals: number
  type: 'usd_quote' | 'jpy' | 'usd_base' | 'gold' | 'silver' | 'crypto'
}

export const INSTRUMENT_SPECS: Record<string, InstrumentSpec> = {
  // USD Quoted (pip=$10/std lot)
  EURUSD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  GBPUSD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  AUDUSD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  NZDUSD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  EURGBP: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  EURCAD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  GBPAUD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  GBPCAD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  AUDCAD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },
  AUDNZD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' },

  // USD Base (pip≈$10/std lot, slight variation by quote)
  USDCAD: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_base' },
  USDCHF: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_base' },
  USDSEK: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_base' },
  USDNOK: { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_base' },

  // JPY Pairs (pip≈$9.09/std at 110)
  USDJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  GBPJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  EURJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  AUDJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  CADJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  CHFJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },
  NZDJPY: { contractSize: 100000, pipSize: 0.01, pipDecimals: 2, type: 'jpy' },

  // Gold (XAUUSD): 1 lot=100 oz, $1 move=$100/lot
  XAUUSD: { contractSize: 100, pipSize: 0.01, pipDecimals: 2, type: 'gold' },

  // Silver (XAGUSD): 1 lot=5000 oz, $0.01 move=$50/lot
  XAGUSD: { contractSize: 5000, pipSize: 0.001, pipDecimals: 3, type: 'silver' },

  // Crypto: 1 lot=1 coin, $1 move=$1/lot
  BTCUSD: { contractSize: 1, pipSize: 1, pipDecimals: 0, type: 'crypto' },
  ETHUSD: { contractSize: 1, pipSize: 0.01, pipDecimals: 2, type: 'crypto' },
}

export const CHECKLIST_ITEMS = [
  "Checked higher timeframe direction",
  "Identified key support/resistance levels",
  "Confirmed entry setup matches trading plan",
  "Set stop loss before entry",
  "Set take profit level",
  "Checked economic calendar for news",
  "Risk is within daily limit",
  "Entry is during preferred session",
  "No emotional/revenge trading",
  "Trade journal updated after close",
]

export const PAIRS = {
  major: ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD', 'USDCHF', 'NZDUSD'],
  cross: ['GBPJPY', 'EURJPY', 'EURGBP', 'AUDJPY', 'GBPAUD', 'EURCAD'],
  metals: ['XAUUSD', 'XAGUSD'],
  crypto: ['BTCUSD', 'ETHUSD'],
}

export const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1']

export const EMOTIONS = [
  '😤 FOMO',
  '😰 Fear',
  '😤 Revenge',
  '😌 Calm',
  '💪 Confident',
  '😔 Hesitant',
  '🤑 Greedy',
  '😎 Disciplined',
  '😤 Impatient',
  '🧠 Focused',
]
