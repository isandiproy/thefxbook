'use client'

import { useState } from 'react'
import { calculateLotSize, getSpec } from '@/lib/trading-calculations'
import { PAIRS } from '@/lib/types'

export function LotCalculator() {
  const [balance, setBalance] = useState('')
  const [riskPercent, setRiskPercent] = useState('')
  const [pair, setPair] = useState('EURUSD')
  const [slPips, setSlPips] = useState('')
  const [refPrice, setRefPrice] = useState('')
  
  const pairOptions = [
    { label: 'Major Pairs', options: PAIRS.major },
    { label: 'Cross Pairs', options: PAIRS.cross },
    { label: 'Metals', options: PAIRS.metals },
    { label: 'Crypto', options: PAIRS.crypto },
  ]
  
  const calc = balance && riskPercent && slPips
    ? calculateLotSize(
        parseFloat(balance),
        parseFloat(riskPercent),
        pair,
        parseFloat(slPips),
        refPrice ? parseFloat(refPrice) : 150
      )
    : null
  
  const spec = getSpec(pair)
  
  // Calculate pip value per lot
  let pipValPerLot = 10
  if (spec.type === 'usd_base' || spec.type === 'jpy') {
    pipValPerLot = (spec.contractSize * spec.pipSize) / (refPrice ? parseFloat(refPrice) : 150)
  } else if (spec.type === 'gold' || spec.type === 'silver' || spec.type === 'crypto') {
    pipValPerLot = spec.contractSize * spec.pipSize
  }
  
  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bebas text-[32px] tracking-[3px]" style={{ color: 'var(--text)' }}>
          LOT SIZE <span style={{ color: 'var(--blue)' }}>CALCULATOR</span>
        </h1>
      </div>
      
      <div className="max-w-[520px]">
        <div 
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[12px] font-bold tracking-[1px] uppercase mb-5" style={{ color: 'var(--text2)' }}>
            ⚡ Lot Size & Dollar Move Calculator
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
                Account Balance ($)
              </label>
              <input
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                placeholder="10000"
                className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none"
                style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
                Risk %
              </label>
              <input
                type="number"
                value={riskPercent}
                onChange={(e) => setRiskPercent(e.target.value)}
                placeholder="1"
                step="0.1"
                className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none"
                style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
                Pair / Instrument
              </label>
              <select
                value={pair}
                onChange={(e) => setPair(e.target.value)}
                className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none cursor-pointer appearance-none"
                style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              >
                {pairOptions.map(group => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
                Stop Loss (Pips)
              </label>
              <input
                type="number"
                value={slPips}
                onChange={(e) => setSlPips(e.target.value)}
                placeholder="20"
                className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none"
                style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
                Current Price (for JPY/USD-base)
              </label>
              <input
                type="number"
                value={refPrice}
                onChange={(e) => setRefPrice(e.target.value)}
                placeholder="e.g. 150.00 for USDJPY"
                step="0.001"
                className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none"
                style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
              />
            </div>
          </div>
          
          {/* Results */}
          <div 
            className="grid grid-cols-3 gap-3 mt-5 p-4 rounded-[10px]"
            style={{ background: 'var(--bg2)', border: '1px solid var(--border)' }}
          >
            <div className="text-center">
              <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                Recommended Lot
              </div>
              <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--blue)' }}>
                {calc ? `${calc.lot} lots` : '-'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                Risk Amount
              </div>
              <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--red)' }}>
                {calc ? `$${calc.riskAmount}` : '-'}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                $/pip (your lot)
              </div>
              <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--text)' }}>
                {calc ? `$${calc.pipValue}/pip` : '-'}
              </div>
            </div>
          </div>
          
          {/* Additional info */}
          {calc && (
            <div 
              className="mt-3.5 p-3.5 rounded-[10px]"
              style={{ background: 'var(--bg2)', border: '1px solid var(--border2)' }}
            >
              <div className="grid grid-cols-2 gap-2.5 mt-1">
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    Pip Value (1.0 lot)
                  </div>
                  <div className="font-mono font-bold" style={{ color: 'var(--text)' }}>
                    ${pipValPerLot.toFixed(2)}/pip
                  </div>
                </div>
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    Pip Value ({calc.lot} lot)
                  </div>
                  <div className="font-mono font-bold" style={{ color: 'var(--blue)' }}>
                    ${calc.pipValue}/pip
                  </div>
                </div>
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    Contract Size
                  </div>
                  <div className="font-mono font-bold" style={{ color: 'var(--text)' }}>
                    {spec.contractSize.toLocaleString()} units
                  </div>
                </div>
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    SL in $
                  </div>
                  <div className="font-mono font-bold" style={{ color: 'var(--red)' }}>
                    ${calc.riskAmount}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Reference Table */}
          <div className="mt-7">
            <div className="text-[12px] font-bold tracking-[1px] uppercase mb-3.5" style={{ color: 'var(--text2)' }}>
              📊 Pip Value Reference Table (per 1.0 Standard Lot)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[12px]">
                <thead>
                  <tr style={{ background: 'var(--bg2)' }}>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Instrument</th>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Contract Size</th>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>1 Pip</th>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>$/pip (1 lot)</th>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>$/pip (0.1 lot)</th>
                    <th className="p-2.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>$/pip (0.01 lot)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { pair: 'EURUSD', size: '100,000 units', pip: '0.0001', v1: '$10.00', v01: '$1.00', v001: '$0.10' },
                    { pair: 'GBPUSD', size: '100,000 units', pip: '0.0001', v1: '$10.00', v01: '$1.00', v001: '$0.10' },
                    { pair: 'AUDUSD', size: '100,000 units', pip: '0.0001', v1: '$10.00', v01: '$1.00', v001: '$0.10' },
                    { pair: 'USDCAD', size: '100,000 units', pip: '0.0001', v1: '~$7.14', v01: '~$0.71', v001: '~$0.07' },
                    { pair: 'USDCHF', size: '100,000 units', pip: '0.0001', v1: '~$11.11', v01: '~$1.11', v001: '~$0.11', highlight: true },
                    { pair: 'USDJPY', size: '100,000 units', pip: '0.01', v1: '~$6.67', v01: '~$0.67', v001: '~$0.07', jpy: true },
                    { pair: 'GBPJPY', size: '100,000 units', pip: '0.01', v1: '~$5.26', v01: '~$0.53', v001: '~$0.05', jpy: true },
                    { pair: 'EURJPY', size: '100,000 units', pip: '0.01', v1: '~$6.67', v01: '~$0.67', v001: '~$0.07', jpy: true },
                    { pair: 'XAUUSD', size: '100 troy oz', pip: '0.01', v1: '$1.00', v01: '$0.10', v001: '$0.01', gold: true },
                    { pair: 'XAGUSD', size: '5,000 troy oz', pip: '0.001', v1: '$5.00', v01: '$0.50', v001: '$0.05', gold: true },
                    { pair: 'BTCUSD', size: '1 BTC', pip: '1.00', v1: '$1.00', v01: '$0.10', v001: '$0.01', crypto: true },
                    { pair: 'ETHUSD', size: '1 ETH', pip: '0.01', v1: '$0.01', v01: '$0.001', v001: '$0.0001', crypto: true },
                  ].map((row) => (
                    <tr 
                      key={row.pair}
                      style={{ 
                        background: row.jpy 
                          ? 'rgba(0,87,255,0.04)' 
                          : row.gold 
                          ? 'rgba(255,214,0,0.06)'
                          : row.crypto 
                          ? 'rgba(0,230,118,0.04)'
                          : 'transparent'
                      }}
                    >
                      <td className="p-2.5 font-mono font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>{row.pair}</td>
                      <td className="p-2.5" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>{row.size}</td>
                      <td className="p-2.5 font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>{row.pip}</td>
                      <td 
                        className="p-2.5 font-mono"
                        style={{ 
                          color: row.gold ? 'var(--gold)' : row.crypto ? 'var(--green)' : 'var(--green)',
                          borderBottom: '1px solid var(--border2)'
                        }}
                      >
                        {row.v1}
                      </td>
                      <td className="p-2.5 font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>{row.v01}</td>
                      <td className="p-2.5 font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>{row.v001}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] mt-2.5" style={{ color: 'var(--text3)' }}>
              * JPY pairs pip value varies with current price. USD-base pairs (USDCAD/USDCHF) vary slightly. Gold $1 move = $100/lot. Silver $0.01 move = $50/lot.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
