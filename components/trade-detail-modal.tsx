'use client'

import { X } from 'lucide-react'
import { formatDate } from '@/lib/trading-calculations'
import type { Trade } from '@/lib/types'

interface TradeDetailModalProps {
  trade: Trade | null
  isOpen: boolean
  onClose: () => void
}

export function TradeDetailModal({ trade, isOpen, onClose }: TradeDetailModalProps) {
  if (!isOpen || !trade) return null
  
  const typeColor = trade.type === 'buy' ? 'var(--green)' : 'var(--red)'
  const pnlColor = trade.pnl > 0 ? 'var(--green)' : trade.pnl < 0 ? 'var(--red)' : 'var(--text)'
  const pipsColor = trade.pips >= 0 ? 'var(--green)' : 'var(--red)'
  
  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
    >
      <div 
        className="rounded-[20px] w-[860px] max-w-[96vw] max-h-[92vh] overflow-y-auto animate-slideUp"
        style={{ 
          background: 'var(--card)',
          border: '1px solid var(--border)',
          boxShadow: '0 0 60px rgba(0,87,255,0.2)'
        }}
      >
        {/* Header */}
        <div 
          className="flex items-center justify-between p-6 px-7 sticky top-0 z-10"
          style={{ background: 'var(--card)', borderBottom: '1px solid var(--border2)' }}
        >
          <h2 className="font-bebas text-[26px] tracking-[3px]" style={{ color: 'var(--text)' }}>
            TRADE <span style={{ color: 'var(--blue)' }}>DETAIL</span>
          </h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[18px] cursor-pointer transition-all hover:bg-[var(--red)] hover:text-white"
            style={{ background: 'var(--bg3)', color: 'var(--text2)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Body */}
        <div className="p-7">
          {/* Top info bar */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <span 
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold"
              style={{ 
                background: 'rgba(0,87,255,0.1)',
                border: '1px solid rgba(0,87,255,0.2)',
                color: 'var(--blue)'
              }}
            >
              {trade.pair}
            </span>
            <span className="text-[18px] font-bold" style={{ color: typeColor }}>
              {trade.type.toUpperCase()}
            </span>
            <ResultBadge result={trade.result} />
            <span className="font-mono text-[20px] font-bold" style={{ color: pnlColor }}>
              {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
            </span>
          </div>
          
          {/* Trade Details Section */}
          <div className="mb-5">
            <div 
              className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
              style={{ color: 'var(--blue)' }}
            >
              Trade Details
              <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <DetailItem label="Entry" value={trade.entry.toString()} mono />
              <DetailItem label="Exit" value={trade.exit.toString()} mono />
              <DetailItem label="Stop Loss" value={trade.sl?.toString() || '-'} mono />
              <DetailItem label="Take Profit" value={trade.tp?.toString() || '-'} mono />
              <DetailItem label="Lot Size" value={trade.lots.toString()} mono />
              <DetailItem 
                label="Pips" 
                value={`${trade.pips >= 0 ? '+' : ''}${trade.pips}`} 
                mono 
                color={pipsColor}
              />
              <DetailItem label="Risk:Reward" value={trade.rr ? `1:${trade.rr}` : '-'} mono />
              <DetailItem label="Timeframe" value={trade.tf} />
              <DetailItem label="Setup" value={trade.setup || '-'} />
              <DetailItem label="Session" value={trade.session || '-'} />
              <DetailItem label="Open" value={formatDate(trade.date)} />
              <DetailItem label="Close" value={formatDate(trade.closeDate)} />
            </div>
          </div>
          
          {/* Pre-Trade Analysis */}
          {trade.preAnalysis && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Pre-Trade Analysis
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text2)' }}>
                {trade.preAnalysis}
              </p>
            </div>
          )}
          
          {/* Post-Trade Review */}
          {trade.postReview && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Post-Trade Review
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text2)' }}>
                {trade.postReview}
              </p>
            </div>
          )}
          
          {/* Lessons Learned */}
          {trade.lessons && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Lessons Learned
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text2)' }}>
                {trade.lessons}
              </p>
            </div>
          )}
          
          {/* Emotions */}
          {trade.emotions && trade.emotions.length > 0 && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Emotions
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <div className="flex flex-wrap gap-2">
                {trade.emotions.map(e => (
                  <span
                    key={e}
                    className="py-1.5 px-3.5 rounded-full text-[12px] font-bold"
                    style={{ 
                      background: 'var(--blue)',
                      border: '1px solid var(--blue)',
                      color: '#fff'
                    }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {/* Ratings */}
          {trade.execRating > 0 && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Ratings
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <div className="flex gap-6">
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    Execution
                  </div>
                  <div style={{ color: 'var(--gold)' }}>
                    {'★'.repeat(trade.execRating)}{'☆'.repeat(5 - trade.execRating)}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
                    Overall
                  </div>
                  <div style={{ color: 'var(--gold)' }}>
                    {'★'.repeat(trade.overallRating || 0)}{'☆'.repeat(5 - (trade.overallRating || 0))}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {/* Checklist */}
          {trade.checklistScore !== undefined && (
            <div className="mb-5">
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Checklist
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <div className="font-mono text-[18px]" style={{ color: 'var(--blue)' }}>
                {trade.checklistScore}/{trade.checklistTotal}
              </div>
            </div>
          )}
          
          {/* Screenshots */}
          {trade.screenshots && trade.screenshots.length > 0 && (
            <div>
              <div 
                className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase mb-3 font-bold"
                style={{ color: 'var(--blue)' }}
              >
                Screenshots
                <div className="flex-1 h-px" style={{ background: 'var(--border2)' }} />
              </div>
              <div className="flex flex-wrap gap-2">
                {trade.screenshots.map((s, i) => (
                  <div 
                    key={i}
                    className="w-[120px] h-[90px] rounded-lg overflow-hidden"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    <img src={s} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function DetailItem({ 
  label, 
  value, 
  mono = false,
  color
}: { 
  label: string
  value: string
  mono?: boolean
  color?: string
}) {
  return (
    <div>
      <div className="text-[9px] tracking-[2px] uppercase mb-0.5" style={{ color: 'var(--text3)' }}>
        {label}
      </div>
      <div 
        className={`text-[14px] font-semibold ${mono ? 'font-mono' : ''}`}
        style={{ color: color || 'var(--text)' }}
      >
        {value}
      </div>
    </div>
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
