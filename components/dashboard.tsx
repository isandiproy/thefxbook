'use client'

import { useAppStore } from '@/lib/store'
import { formatDate } from '@/lib/trading-calculations'
import type { Trade } from '@/lib/types'

interface DashboardProps {
  onNewTrade: () => void
  onViewTrade: (trade: Trade) => void
}

export function Dashboard({ onNewTrade, onViewTrade }: DashboardProps) {
  const { trades, deleteTrade } = useAppStore()
  
  const totalPnL = trades.reduce((a, t) => a + t.pnl, 0)
  const wins = trades.filter(t => t.result === 'WIN').length
  const losses = trades.filter(t => t.result === 'LOSS').length
  const wr = trades.length ? ((wins / trades.length) * 100).toFixed(1) : '0'
  const avgWin = wins ? trades.filter(t => t.result === 'WIN').reduce((a, t) => a + t.pnl, 0) / wins : 0
  const avgLoss = losses ? trades.filter(t => t.result === 'LOSS').reduce((a, t) => a + t.pnl, 0) / losses : 0
  const profitFactor = Math.abs(avgLoss) > 0 ? Math.abs(avgWin / avgLoss).toFixed(2) : '-'
  
  const recentTrades = trades.slice(0, 10)
  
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
          DASH<span style={{ color: 'var(--blue)' }}>BOARD</span>
        </h1>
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
      
      {/* Stats Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 mb-6">
        <StatCard 
          label="Total P&L" 
          value={`${totalPnL >= 0 ? '+' : ''}$${totalPnL.toFixed(2)}`}
          sub={`${trades.length} trades`}
          type={totalPnL >= 0 ? 'green' : 'red'}
          valueColor={totalPnL >= 0 ? 'var(--green)' : 'var(--red)'}
        />
        <StatCard 
          label="Win Rate" 
          value={`${wr}%`}
          sub={`${wins}W / ${losses}L`}
        />
        <StatCard 
          label="Avg Win" 
          value={`+$${avgWin.toFixed(2)}`}
          type="green"
          valueColor="var(--green)"
        />
        <StatCard 
          label="Avg Loss" 
          value={`$${avgLoss.toFixed(2)}`}
          type="red"
          valueColor="var(--red)"
        />
        <StatCard 
          label="Profit Factor" 
          value={profitFactor}
          type="gold"
        />
        <StatCard 
          label="Total Trades" 
          value={trades.length.toString()}
        />
      </div>
      
      {/* Recent Trades Table */}
      <div 
        className="rounded-xl overflow-hidden"
        style={{ 
          background: 'var(--card)',
          border: '1px solid var(--border2)'
        }}
      >
        <div 
          className="flex items-center justify-between p-4 px-5"
          style={{ borderBottom: '1px solid var(--border2)' }}
        >
          <div className="text-[13px] font-bold tracking-[1px]" style={{ color: 'var(--text)' }}>
            RECENT TRADES
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr style={{ background: 'var(--bg2)' }}>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Pair</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Type</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Entry</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Exit</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Lot</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>P&L ($)</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Pips</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Result</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Date</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Setup</th>
                <th className="p-2.5 px-3.5 text-left text-[10px] tracking-[2px] uppercase font-semibold" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentTrades.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center p-8" style={{ color: 'var(--text3)' }}>
                    No trades yet. Add your first trade!
                  </td>
                </tr>
              ) : (
                recentTrades.map((trade) => (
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

interface StatCardProps {
  label: string
  value: string
  sub?: string
  type?: 'green' | 'red' | 'gold'
  valueColor?: string
}

function StatCard({ label, value, sub, type, valueColor }: StatCardProps) {
  const borderColor = type === 'green' ? 'var(--green)' : type === 'red' ? 'var(--red)' : type === 'gold' ? 'var(--gold)' : 'var(--blue)'
  
  return (
    <div 
      className="relative rounded-xl p-4 px-5 overflow-hidden transition-all hover:translate-y-[-2px]"
      style={{ 
        background: 'var(--card)',
        border: '1px solid var(--border2)'
      }}
    >
      <div 
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background: borderColor }}
      />
      <div className="text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
        {label}
      </div>
      <div 
        className="font-mono text-[22px] font-bold"
        style={{ color: valueColor || 'var(--text)' }}
      >
        {value}
      </div>
      {sub && (
        <div className="text-[11px] mt-1" style={{ color: 'var(--text3)' }}>
          {sub}
        </div>
      )}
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
      <td className="p-2.5 px-3.5" style={{ borderBottom: '1px solid var(--border2)' }}>
        <ResultBadge result={trade.result} />
      </td>
      <td className="p-2.5 px-3.5 text-[11px]" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>
        {formatDate(trade.date)}
      </td>
      <td className="p-2.5 px-3.5 text-[11px]" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border2)' }}>
        {trade.setup}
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
