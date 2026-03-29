'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function TradeCalendar() {
  const { trades } = useAppStore()
  const [calDate, setCalDate] = useState(new Date())
  const [calView, setCalView] = useState<'monthly' | 'weekly'>('monthly')
  
  const year = calDate.getFullYear()
  const month = calDate.getMonth()
  
  const monthTrades = trades.filter(t => {
    const d = new Date(t.date)
    return d.getFullYear() === year && d.getMonth() === month
  })
  
  const mPnL = monthTrades.reduce((a, t) => a + t.pnl, 0)
  const mWins = monthTrades.filter(t => t.result === 'WIN').length
  const mWR = monthTrades.length ? ((mWins / monthTrades.length) * 100).toFixed(0) : '0'
  
  // Weekly stats
  const now = new Date()
  const weekStart = new Date(now)
  weekStart.setDate(now.getDate() - now.getDay())
  const weekTrades = trades.filter(t => {
    const d = new Date(t.date)
    return d >= weekStart && d <= now
  })
  const wPnL = weekTrades.reduce((a, t) => a + t.pnl, 0)
  
  const changeMonth = (dir: number) => {
    const newDate = new Date(calDate)
    newDate.setMonth(newDate.getMonth() + dir)
    setCalDate(newDate)
  }
  
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const todayStr = new Date().toDateString()
  
  // Generate calendar days
  const calendarDays = []
  
  // Previous month days
  for (let i = 0; i < firstDay; i++) {
    const prev = new Date(year, month, 0 - firstDay + i + 1)
    calendarDays.push({ date: prev, otherMonth: true })
  }
  
  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    calendarDays.push({ date: new Date(year, month, d), otherMonth: false })
  }
  
  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bebas text-[32px] tracking-[3px]" style={{ color: 'var(--text)' }}>
          TRADE <span style={{ color: 'var(--blue)' }}>CALENDAR</span>
        </h1>
        <div className="flex gap-1">
          <button
            onClick={() => setCalView('monthly')}
            className={`py-1.5 px-3 rounded-md text-[12px] font-bold tracking-[0.5px] cursor-pointer transition-all`}
            style={{ 
              background: calView === 'monthly' ? 'var(--blue)' : 'transparent',
              color: calView === 'monthly' ? '#fff' : 'var(--text3)'
            }}
          >
            Monthly
          </button>
          <button
            onClick={() => setCalView('weekly')}
            className={`py-1.5 px-3 rounded-md text-[12px] font-bold tracking-[0.5px] cursor-pointer transition-all`}
            style={{ 
              background: calView === 'weekly' ? 'var(--blue)' : 'transparent',
              color: calView === 'weekly' ? '#fff' : 'var(--text3)'
            }}
          >
            Weekly
          </button>
        </div>
      </div>
      
      {/* Period Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div 
          className="rounded-xl p-4 text-center"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
            Monthly P&L
          </div>
          <div 
            className="font-mono text-[20px] font-bold"
            style={{ color: mPnL >= 0 ? 'var(--green)' : 'var(--red)' }}
          >
            {mPnL >= 0 ? '+' : ''}${mPnL.toFixed(2)}
          </div>
        </div>
        <div 
          className="rounded-xl p-4 text-center"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
            Monthly Trades
          </div>
          <div className="font-mono text-[20px] font-bold" style={{ color: 'var(--text)' }}>
            {monthTrades.length}
          </div>
        </div>
        <div 
          className="rounded-xl p-4 text-center"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
            Monthly Win Rate
          </div>
          <div className="font-mono text-[20px] font-bold" style={{ color: 'var(--text)' }}>
            {mWR}%
          </div>
        </div>
        <div 
          className="rounded-xl p-4 text-center"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
            Week Trades
          </div>
          <div className="font-mono text-[20px] font-bold" style={{ color: 'var(--text)' }}>
            {weekTrades.length}
          </div>
        </div>
        <div 
          className="rounded-xl p-4 text-center col-span-2"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>
            Weekly P&L
          </div>
          <div 
            className="font-mono text-[20px] font-bold"
            style={{ color: wPnL >= 0 ? 'var(--green)' : 'var(--red)' }}
          >
            {wPnL >= 0 ? '+' : ''}${wPnL.toFixed(2)}
          </div>
        </div>
      </div>
      
      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => changeMonth(-1)}
          className="py-1.5 px-3.5 rounded-md font-rajdhani text-[13px] font-bold cursor-pointer transition-all flex items-center gap-1"
          style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text2)' }}
        >
          <ChevronLeft className="w-4 h-4" /> Prev
        </button>
        <div className="font-bebas text-[22px] tracking-[3px]" style={{ color: 'var(--text)' }}>
          {new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase()}
        </div>
        <button
          onClick={() => changeMonth(1)}
          className="py-1.5 px-3.5 rounded-md font-rajdhani text-[13px] font-bold cursor-pointer transition-all flex items-center gap-1"
          style={{ background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text2)' }}
        >
          Next <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      {/* Calendar Grid */}
      <div 
        className="grid grid-cols-7 gap-px rounded-[10px] overflow-hidden"
        style={{ background: 'var(--border2)' }}
      >
        {/* Day headers */}
        {days.map(day => (
          <div 
            key={day}
            className="p-2 text-center text-[10px] font-bold tracking-[2px] uppercase"
            style={{ background: 'var(--bg2)', color: 'var(--text3)' }}
          >
            {day}
          </div>
        ))}
        
        {/* Calendar days */}
        {calendarDays.map((dayData, i) => {
          const dateStr = dayData.date.toDateString()
          const dayTrades = trades.filter(t => new Date(t.date).toDateString() === dateStr)
          const dayPnL = dayTrades.reduce((a, t) => a + t.pnl, 0)
          const isToday = dateStr === todayStr
          
          return (
            <div
              key={i}
              className={`p-2 min-h-[80px] cursor-pointer transition-all ${dayData.otherMonth ? 'opacity-40' : ''}`}
              style={{ 
                background: 'var(--card)',
                border: isToday ? '1px solid var(--blue)' : 'none'
              }}
            >
              <div className="text-[12px] font-bold mb-1" style={{ color: 'var(--text3)' }}>
                {dayData.date.getDate()}
              </div>
              {dayPnL !== 0 && (
                <div 
                  className="font-mono text-[11px] font-bold"
                  style={{ color: dayPnL > 0 ? 'var(--green)' : 'var(--red)' }}
                >
                  {dayPnL > 0 ? '+' : ''}${dayPnL.toFixed(0)}
                </div>
              )}
              {dayTrades.length > 0 && (
                <div className="text-[9px] mt-0.5" style={{ color: 'var(--text3)' }}>
                  {dayTrades.length} trade{dayTrades.length > 1 ? 's' : ''}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
