import { INSTRUMENT_SPECS, type InstrumentSpec } from './types'

export function getSpec(pair: string): InstrumentSpec {
  return INSTRUMENT_SPECS[pair] || { contractSize: 100000, pipSize: 0.0001, pipDecimals: 4, type: 'usd_quote' }
}

export function calcPnLValue(
  pair: string, 
  type: 'buy' | 'sell', 
  entry: number, 
  exit: number, 
  lots: number
): { pnl: number; pips: number; dollarPerPip: number; pipValuePerLot: number } {
  if (!entry || !exit || !lots) return { pnl: 0, pips: 0, dollarPerPip: 0, pipValuePerLot: 0 }
  
  const spec = getSpec(pair)
  const direction = type === 'buy' ? 1 : -1
  const priceDiff = (exit - entry) * direction
  const pips = parseFloat((priceDiff / spec.pipSize).toFixed(1))
  let pnl = 0
  let dollarPerPip = 0

  switch (spec.type) {
    case 'usd_quote':
      dollarPerPip = 10
      pnl = lots * spec.contractSize * priceDiff
      break

    case 'usd_base':
      dollarPerPip = (spec.contractSize * spec.pipSize) / exit
      pnl = lots * spec.contractSize * priceDiff / exit
      break

    case 'jpy':
      dollarPerPip = (spec.contractSize * spec.pipSize) / exit
      pnl = lots * spec.contractSize * priceDiff / exit
      break

    case 'gold':
      dollarPerPip = spec.contractSize * spec.pipSize
      pnl = lots * spec.contractSize * priceDiff
      break

    case 'silver':
      dollarPerPip = spec.contractSize * spec.pipSize
      pnl = lots * spec.contractSize * priceDiff
      break

    case 'crypto':
      dollarPerPip = spec.contractSize * spec.pipSize
      pnl = lots * spec.contractSize * priceDiff
      break

    default:
      dollarPerPip = 10
      pnl = lots * spec.contractSize * priceDiff
  }

  return {
    pnl: parseFloat(pnl.toFixed(2)),
    pips: pips,
    dollarPerPip: parseFloat((dollarPerPip * lots).toFixed(4)),
    pipValuePerLot: parseFloat(dollarPerPip.toFixed(4)),
  }
}

export function calcRR(entry: number, sl: number, tp: number): number | null {
  if (!entry || !sl || !tp) return null
  const risk = Math.abs(entry - sl)
  const reward = Math.abs(tp - entry)
  if (risk === 0) return null
  return parseFloat((reward / risk).toFixed(2))
}

export function getPipValuePerLot(pair: string, priceForJPY?: number): number {
  const spec = getSpec(pair)
  switch (spec.type) {
    case 'usd_quote': return 10
    case 'usd_base': return parseFloat(((spec.contractSize * spec.pipSize) / (priceForJPY || 1.3)).toFixed(4))
    case 'jpy': return parseFloat(((spec.contractSize * spec.pipSize) / (priceForJPY || 150)).toFixed(4))
    case 'gold': return spec.contractSize * spec.pipSize
    case 'silver': return spec.contractSize * spec.pipSize
    case 'crypto': return spec.contractSize * spec.pipSize
    default: return 10
  }
}

export function calculateLotSize(
  balance: number, 
  riskPercent: number, 
  pair: string, 
  slPips: number, 
  refPrice: number = 150
): { lot: number; riskAmount: number; pipValue: number } {
  const riskAmt = balance * (riskPercent / 100)
  const spec = getSpec(pair)
  
  let pipValPerLot: number
  switch (spec.type) {
    case 'usd_quote': pipValPerLot = 10; break
    case 'usd_base': pipValPerLot = (spec.contractSize * spec.pipSize) / refPrice; break
    case 'jpy': pipValPerLot = (spec.contractSize * spec.pipSize) / refPrice; break
    case 'gold': pipValPerLot = spec.contractSize * spec.pipSize; break
    case 'silver': pipValPerLot = spec.contractSize * spec.pipSize; break
    case 'crypto': pipValPerLot = spec.contractSize * spec.pipSize; break
    default: pipValPerLot = 10
  }
  
  const lot = riskAmt / (slPips * pipValPerLot)
  const actualPipVal = pipValPerLot * lot
  
  return {
    lot: parseFloat(lot.toFixed(2)),
    riskAmount: parseFloat(riskAmt.toFixed(2)),
    pipValue: parseFloat(actualPipVal.toFixed(2))
  }
}

export function formatPnL(val: number): { text: string; className: string } {
  const prefix = val >= 0 ? '+$' : '-$'
  return {
    text: prefix + Math.abs(val).toFixed(2),
    className: val > 0 ? 'text-positive' : val < 0 ? 'text-negative' : ''
  }
}

export function formatDate(d: string): string {
  if (!d) return '-'
  return new Date(d).toLocaleDateString('en-GB', { 
    day: '2-digit', 
    month: 'short', 
    year: '2-digit' 
  })
}
