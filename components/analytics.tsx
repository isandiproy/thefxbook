'use client'

import { useAppStore } from '@/lib/store'

export function Analytics() {
  const { trades } = useAppStore()
  
  const totalPnL = trades.reduce((a, t) => a + t.pnl, 0)
  const wins = trades.filter(t => t.result === 'WIN')
  const losses = trades.filter(t => t.result === 'LOSS')
  const be = trades.filter(t => t.result === 'BE')
  const wr = trades.length ? ((wins.length / trades.length) * 100).toFixed(1) : '0'
  const bestTrade = trades.length ? trades.reduce((a, t) => t.pnl > a.pnl ? t : a, trades[0]) : null
  const worstTrade = trades.length ? trades.reduce((a, t) => t.pnl < a.pnl ? t : a, trades[0]) : null
  const avgRR = trades.filter(t => t.rr).length 
    ? (trades.filter(t => t.rr).reduce((a, t) => a + (t.rr || 0), 0) / trades.filter(t => t.rr).length).toFixed(2) 
    : '-'
  
  // Monthly data
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const currentYear = new Date().getFullYear()
  const monthlyData = months.map((m, i) => {
    const mt = trades.filter(t => {
      const d = new Date(t.date)
      return d.getMonth() === i && d.getFullYear() === currentYear
    })
    return { m, pnl: mt.reduce((a, t) => a + t.pnl, 0) }
  })
  const maxAbs = Math.max(...monthlyData.map(d => Math.abs(d.pnl)), 1)
  
  // Pie chart data
  const total = trades.length || 1
  const wPct = (wins.length / total) * 100
  const lPct = (losses.length / total) * 100
  const bPct = (be.length / total) * 100
  
  // Setups data
  const setups: Record<string, { count: number; pnl: number }> = {}
  trades.forEach(t => {
    if (!setups[t.setup]) setups[t.setup] = { count: 0, pnl: 0 }
    setups[t.setup].count++
    setups[t.setup].pnl += t.pnl
  })
  const setupList = Object.entries(setups)
    .sort((a, b) => b[1].pnl - a[1].pnl)
    .slice(0, 5)
  
  // Pairs data
  const pairs: Record<string, { count: number; pnl: number }> = {}
  trades.forEach(t => {
    if (!pairs[t.pair]) pairs[t.pair] = { count: 0, pnl: 0 }
    pairs[t.pair].count++
    pairs[t.pair].pnl += t.pnl
  })
  const pairsList = Object.entries(pairs)
    .sort((a, b) => b[1].pnl - a[1].pnl)
    .slice(0, 6)
  
  // Pie chart SVG
  const drawPieSegment = (startAngle: number, endAngle: number, color: string) => {
    if (startAngle === endAngle) return null
    const r = 40, cx = 50, cy = 50
    const start = polarToCart(cx, cy, r, startAngle)
    const end = polarToCart(cx, cy, r, endAngle)
    const large = endAngle - startAngle > 180 ? 1 : 0
    return `M${cx},${cy} L${start.x},${start.y} A${r},${r} 0 ${large},1 ${end.x},${end.y} Z`
  }
  
  const polarToCart = (cx: number, cy: number, r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }
  
  let pieAngle = -90
  const pieSegments: { path: string; color: string }[] = []
  
  if (wPct > 0) {
    const deg = (wPct / 100) * 360
    pieSegments.push({ path: drawPieSegment(pieAngle, pieAngle + deg, 'var(--green)') || '', color: 'var(--green)' })
    pieAngle += deg
  }
  if (lPct > 0) {
    const deg = (lPct / 100) * 360
    pieSegments.push({ path: drawPieSegment(pieAngle, pieAngle + deg, 'var(--red)') || '', color: 'var(--red)' })
    pieAngle += deg
  }
  if (bPct > 0) {
    const deg = (bPct / 100) * 360
    pieSegments.push({ path: drawPieSegment(pieAngle, pieAngle + deg, 'var(--gold)') || '', color: 'var(--gold)' })
  }
  
  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-bebas text-[32px] tracking-[3px]" style={{ color: 'var(--text)' }}>
          ANALYTICS <span style={{ color: 'var(--blue)' }}>&amp; STATS</span>
        </h1>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4 mb-5">
        <StatCard 
          label="Total P&L" 
          value={`${totalPnL >= 0 ? '+' : ''}$${totalPnL.toFixed(2)}`}
          type={totalPnL >= 0 ? 'green' : 'red'}
          valueColor={totalPnL >= 0 ? 'var(--green)' : 'var(--red)'}
        />
        <StatCard label="Win Rate" value={`${wr}%`} />
        <StatCard label="Avg R:R" value={`1:${avgRR}`} />
        <StatCard 
          label="Best Trade" 
          value={bestTrade ? `+$${bestTrade.pnl.toFixed(2)}` : '-'}
          type="green"
          valueColor="var(--green)"
        />
        <StatCard 
          label="Worst Trade" 
          value={worstTrade ? `$${worstTrade.pnl.toFixed(2)}` : '-'}
          type="red"
          valueColor="var(--red)"
        />
        <StatCard label="Total Trades" value={trades.length.toString()} />
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Monthly P&L Chart */}
        <div 
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[12px] font-bold tracking-[1px] uppercase mb-4" style={{ color: 'var(--text2)' }}>
            Monthly P&L
          </div>
          <div className="flex items-end gap-1.5 h-[120px] mb-2">
            {monthlyData.map((d, i) => {
              const h = Math.max((Math.abs(d.pnl) / maxAbs) * 110, 2)
              return (
                <div key={i} className="flex flex-col items-center gap-1 flex-1">
                  <div 
                    className="w-full rounded-t-[4px] transition-all"
                    style={{ 
                      height: `${h}px`,
                      minHeight: '4px',
                      background: d.pnl >= 0 
                        ? 'linear-gradient(180deg, var(--green), rgba(0,230,118,0.5))'
                        : 'linear-gradient(0deg, var(--red), rgba(255,23,68,0.5))'
                    }}
                    title={`${d.m}: $${d.pnl.toFixed(2)}`}
                  />
                  <div className="text-[9px] text-center" style={{ color: 'var(--text3)' }}>
                    {d.m}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        
        {/* Win/Loss/BE Pie Chart */}
        <div 
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[12px] font-bold tracking-[1px] uppercase mb-4" style={{ color: 'var(--text2)' }}>
            Win / Loss / BE
          </div>
          <div className="flex items-center gap-5">
            <svg className="w-[100px] h-[100px] shrink-0" viewBox="0 0 100 100">
              {pieSegments.length === 0 ? (
                <circle cx="50" cy="50" r="40" fill="var(--bg3)" />
              ) : (
                pieSegments.map((seg, i) => (
                  <path key={i} d={seg.path} fill={seg.color} opacity={0.9} />
                ))
              )}
              <circle cx="50" cy="50" r="22" fill="var(--card)" />
            </svg>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text2)' }}>
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: 'var(--green)' }} />
                Win {wins.length} ({wPct.toFixed(0)}%)
              </div>
              <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text2)' }}>
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: 'var(--red)' }} />
                Loss {losses.length} ({lPct.toFixed(0)}%)
              </div>
              <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text2)' }}>
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: 'var(--gold)' }} />
                BE {be.length} ({bPct.toFixed(0)}%)
              </div>
            </div>
          </div>
        </div>
        
        {/* Best Setups */}
        <div 
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[12px] font-bold tracking-[1px] uppercase mb-4" style={{ color: 'var(--text2)' }}>
            Best Setups
          </div>
          {setupList.length === 0 ? (
            <div className="text-[13px]" style={{ color: 'var(--text3)' }}>No data yet</div>
          ) : (
            setupList.map(([s, d]) => (
              <div 
                key={s}
                className="flex justify-between items-center py-2"
                style={{ borderBottom: '1px solid var(--border2)' }}
              >
                <div>
                  <div className="text-[12px] font-bold">{s || 'Unnamed'}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text3)' }}>{d.count} trades</div>
                </div>
                <div 
                  className="font-mono font-bold"
                  style={{ color: d.pnl >= 0 ? 'var(--green)' : 'var(--red)' }}
                >
                  {d.pnl >= 0 ? '+' : ''}${d.pnl.toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Pairs Performance */}
        <div 
          className="rounded-xl p-5"
          style={{ background: 'var(--card)', border: '1px solid var(--border2)' }}
        >
          <div className="text-[12px] font-bold tracking-[1px] uppercase mb-4" style={{ color: 'var(--text2)' }}>
            Pairs Performance
          </div>
          {pairsList.length === 0 ? (
            <div className="text-[13px]" style={{ color: 'var(--text3)' }}>No data yet</div>
          ) : (
            pairsList.map(([p, d]) => (
              <div 
                key={p}
                className="flex justify-between items-center py-2"
                style={{ borderBottom: '1px solid var(--border2)' }}
              >
                <div>
                  <div className="text-[12px] font-bold font-mono">{p}</div>
                  <div className="text-[10px]" style={{ color: 'var(--text3)' }}>{d.count} trades</div>
                </div>
                <div 
                  className="font-mono font-bold"
                  style={{ color: d.pnl >= 0 ? 'var(--green)' : 'var(--red)' }}
                >
                  {d.pnl >= 0 ? '+' : ''}${d.pnl.toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: string
  type?: 'green' | 'red' | 'gold'
  valueColor?: string
}

function StatCard({ label, value, type, valueColor }: StatCardProps) {
  const borderColor = type === 'green' ? 'var(--green)' : type === 'red' ? 'var(--red)' : type === 'gold' ? 'var(--gold)' : 'var(--blue)'
  
  return (
    <div 
      className="relative rounded-xl p-4 px-5 overflow-hidden transition-all"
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
    </div>
  )
}
