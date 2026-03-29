'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { formatDate } from '@/lib/trading-calculations'
import type { Trade } from '@/lib/types'

interface TradeLogProps {
  onNewTrade: () => void
  onViewTrade: (trade: Trade) => void
}

export function TradeLog({ onNewTrade, onViewTrade }: TradeLogProps) {
  const { trades, deleteTrade } = useAppStore()
  const [filter, setFilter] = useState('')
  
  const pairs = [...new Set(trades.map(t => t.pair))]
  const filteredTrades = filter ? trades.filter(t => t.pair === filter) : trades
  
  const handleDelete = (id: string) => {
    if (confirm('Delete this trade?')) {
      deleteTrade(id)
    }
  }
  
  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bebas text-[32px] tracking-[3px]" style={{ color: 'var(--text)' }}>
          TRADE <span style={{ color: 'var(--blue)' }}>LOG</span>
        </h1>
        <div className="flex items-center gap-2.5">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-40 py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none cursor-pointer appearance-none"
            style={{ 
              background: 'var(--bg2)',
              border: '1px solid var(--border)',
              color: 'var(--text)'
            }}
          >
            <option value="">All Pairs</option>
            {pairs.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <button
            onClick={onNewTrade}
            className="px-5 py-2.5 rounded-lg font-rajdhani text-[13px] font-bold tracking-[1px] cursor-pointer transition-all flex items-center gap-1.5 text-white hover:translate-y-[-1px]"
            style={{ 
              background: 'var(--blue)',
              boxShadow: '0 4px 16px rgba(0,87,255,0.3)'
            }}
          >
            + NEW TRADE
          </button>
        </div>
      </div>
      
      {/* Trades Table */}
      <div 
        className="rounded-xl overflow-hidden"
        style={{ 
          background: 'var(--card)',
          border: '1px solid var(--border2)'
        }}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: 'var(--bg2)' }}>
                {['Pair', 'Type', 'TF', 'Entry', 'Exit', 'Lot', 'P&L ($)', 'Pips', 'RR', 'Result', 'Setup', 'Emotion', 'Date', 'Action'].map(header => (
                  <th 
                    key={header}
                    className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold"
                    style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTrades.length === 0 ? (
                <tr>
                  <td colSpan={14} className="text-center p-8" style={{ color: 'var(--text3)' }}>
                    No trades found
                  </td>
                </tr>
              ) : (
                filteredTrades.map((trade) => (
                  <TradeRow 
                    key={trade.id} 
                    trade={trade} 
                    onView={() => onViewTrade(trade)}
                    onDelete={() => handleDelete(trade.id)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

interface TradeRowProps {
  trade: Trade
  onView: () => void
  onDelete: () => void
}

function TradeRow({ trade, onView, onDelete }: TradeRowProps) {
  const pnlColor = trade.pnl > 0 ? 'var(--green)' : trade.pnl < 0 ? 'var(--red)' : 'var(--text)'
  const pipsColor = trade.pips >= 0 ? 'var(--green)' : 'var(--red)'
  const typeColor = trade.type === 'buy' ? 'var(--green)' : 'var(--red)'
  
  return (
    <tr className="hover:bg-[var(--border2)]">
      <td className="p-2.5 px-3.5 text-[13px] font-mono font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.pair}
      </td>
      <td className="p-2.5 px-3.5 text-[13px] font-bold" style={{ color: typeColor, borderBottom: '1px solid var(--border2)' }}>
        {trade.type.toUpperCase()}
      </td>
      <td className="p-2.5 px-3.5 text-[13px] font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.tf}
      </td>
      <td className="p-2.5 px-3.5 text-[13px] font-mono font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.entry}
      </td>
      <td className="p-2.5 px-3.5 text-[13px] font-mono font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.exit}
      </td>
      <td className="p-2.5 px-3.5 text-[13px] font-mono font-medium" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.lots}
      </td>
      <td className="p-2.5 px-3.5 text-[12px] font-mono font-medium" style={{ color: pnlColor, borderBottom: '1px solid var(--border2)' }}>
        {trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
      </td>
      <td className="p-2.5 px-3.5 text-[12px] font-mono font-medium" style={{ color: pipsColor, borderBottom: '1px solid var(--border2)' }}>
        {trade.pips >= 0 ? '+' : ''}{trade.pips}
      </td>
      <td className="p-2.5 px-3.5 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {trade.rr ? `1:${trade.rr}` : '-'}
      </td>
      <td className="p-2.5 px-3.5" style={{ borderBottom: '1px solid var(--border2)' }}>
        <ResultBadge result={trade.result} />
      </td>
      <td className="p-2.5 px-3.5 text-[11px]" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>
        {trade.setup}
      </td>
      <td className="p-2.5 px-3.5 text-[11px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border2)' }}>
        {(trade.emotions || []).slice(0, 2).join(' ')}
      </td>
      <td className="p-2.5 px-3.5 text-[11px]" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>
        {formatDate(trade.date)}
      </td>
      <td className="p-2.5 px-3.5" style={{ borderBottom: '1px solid var(--border2)' }}>
        <button
          onClick={onView}
          className="px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all mr-2"
          style={{ 
            background: 'none',
            border: '1px solid var(--border)',
            color: 'var(--text2)'
          }}
        >
          VIEW
        </button>
        <button
          onClick={onDelete}
          className="text-[16px] cursor-pointer p-0 px-1"
          style={{ 
            background: 'none',
            border: 'none',
            color: 'var(--red)'
          }}
        >
          ×
        </button>
      </td>
    </tr>
  )
}

function ResultBadge({ result }: { result: 'WIN' | 'LOSS' | 'BE' }) {
  const colors = {
    WIN: { bg: 'rgba(0,230,118,0.12)', color: 'var(--green)' },
    LOSS: { bg: 'rgba(255,23,68,0.12)', color: 'var(--red)' },
    BE: { bg: 'rgba(255,214,0,0.12)', color: 'var(--gold)' },
  }
  
  return (
    <span 
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-[0.5px]"
      style={{ background: colors[result].bg, color: colors[result].color }}
    >
      {result}
    </span>
  )
}
