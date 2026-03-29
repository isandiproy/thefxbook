'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { calcPnLValue, calcRR } from '@/lib/trading-calculations'
import { PAIRS, TIMEFRAMES, EMOTIONS, CHECKLIST_ITEMS, type Trade } from '@/lib/types'

interface TradeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TradeModal({ isOpen, onClose }: TradeModalProps) {
  const { addTrade } = useAppStore()
  const [activeTab, setActiveTab] = useState(0)
  
  // Trade entry form
  const [pair, setPair] = useState('EURUSD')
  const [type, setType] = useState<'buy' | 'sell'>('buy')
  const [entry, setEntry] = useState('')
  const [exit, setExit] = useState('')
  const [sl, setSl] = useState('')
  const [tp, setTp] = useState('')
  const [lots, setLots] = useState('')
  const [tf, setTf] = useState('H1')
  const [date, setDate] = useState('')
  const [closeDate, setCloseDate] = useState('')
  const [setup, setSetup] = useState('')
  const [session, setSession] = useState('')
  const [notes, setNotes] = useState('')
  
  // Pre-trade
  const [bias, setBias] = useState('Bullish')
  const [htf, setHtf] = useState('Uptrend')
  const [preAnalysis, setPreAnalysis] = useState('')
  const [riskAmt, setRiskAmt] = useState('')
  const [confluence, setConfluence] = useState('')
  const [expectation, setExpectation] = useState('')
  
  // Post-trade
  const [postReview, setPostReview] = useState('')
  const [lessons, setLessons] = useState('')
  const [wentWell, setWentWell] = useState('')
  const [improve, setImprove] = useState('')
  const [exitReason, setExitReason] = useState('Hit TP')
  const [execRating, setExecRating] = useState(0)
  const [overallRating, setOverallRating] = useState(0)
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([])
  
  // Checklist
  const [checkedItems, setCheckedItems] = useState<boolean[]>(new Array(CHECKLIST_ITEMS.length).fill(false))
  
  // Screenshots
  const [screenshots, setScreenshots] = useState<string[]>([])
  const [chartPattern, setChartPattern] = useState('None')
  
  // Set default dates
  useEffect(() => {
    if (isOpen) {
      const now = new Date().toISOString().slice(0, 16)
      setDate(now)
      setCloseDate(now)
    }
  }, [isOpen])
  
  // Calculate P&L preview
  const pnlData = entry && exit && lots 
    ? calcPnLValue(pair, type, parseFloat(entry), parseFloat(exit), parseFloat(lots))
    : null
  
  const rrValue = entry && sl && tp
    ? calcRR(parseFloat(entry), parseFloat(sl), parseFloat(tp))
    : null
  
  const result = pnlData 
    ? pnlData.pnl > 0 ? 'WIN' : pnlData.pnl < 0 ? 'LOSS' : 'BE'
    : null
  
  const handleSave = () => {
    if (!entry || !exit || !lots) {
      alert('Please fill entry, exit and lot size')
      return
    }
    
    const pnl = calcPnLValue(pair, type, parseFloat(entry), parseFloat(exit), parseFloat(lots))
    const rr = sl && tp ? calcRR(parseFloat(entry), parseFloat(sl), parseFloat(tp)) : null
    const checklistScore = checkedItems.filter(Boolean).length
    
    const trade: Trade = {
      id: Date.now().toString(),
      pair,
      type,
      entry: parseFloat(entry),
      exit: parseFloat(exit),
      sl: sl ? parseFloat(sl) : null,
      tp: tp ? parseFloat(tp) : null,
      lots: parseFloat(lots),
      pnl: pnl.pnl,
      pips: pnl.pips,
      rr,
      tf,
      date: date || new Date().toISOString(),
      closeDate: closeDate || new Date().toISOString(),
      setup,
      session,
      notes,
      bias,
      htf,
      preAnalysis,
      riskAmt,
      confluence,
      expectation,
      postReview,
      lessons,
      wentWell,
      improve,
      exitReason,
      chartPattern,
      emotions: selectedEmotions,
      execRating,
      overallRating,
      checklistScore,
      checklistTotal: CHECKLIST_ITEMS.length,
      screenshots,
      result: pnl.pnl > 0 ? 'WIN' : pnl.pnl < 0 ? 'LOSS' : 'BE',
    }
    
    addTrade(trade)
    resetForm()
    onClose()
  }
  
  const resetForm = () => {
    setActiveTab(0)
    setPair('EURUSD')
    setType('buy')
    setEntry('')
    setExit('')
    setSl('')
    setTp('')
    setLots('')
    setTf('H1')
    setSetup('')
    setSession('')
    setNotes('')
    setBias('Bullish')
    setHtf('Uptrend')
    setPreAnalysis('')
    setRiskAmt('')
    setConfluence('')
    setExpectation('')
    setPostReview('')
    setLessons('')
    setWentWell('')
    setImprove('')
    setExitReason('Hit TP')
    setExecRating(0)
    setOverallRating(0)
    setSelectedEmotions([])
    setCheckedItems(new Array(CHECKLIST_ITEMS.length).fill(false))
    setScreenshots([])
    setChartPattern('None')
  }
  
  const handleScreenshots = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setScreenshots(prev => [...prev, ev.target!.result as string])
        }
      }
      reader.readAsDataURL(file)
    })
  }
  
  const toggleEmotion = (emotion: string) => {
    setSelectedEmotions(prev => 
      prev.includes(emotion) 
        ? prev.filter(e => e !== emotion)
        : [...prev, emotion]
    )
  }
  
  const toggleCheckItem = (index: number) => {
    setCheckedItems(prev => {
      const next = [...prev]
      next[index] = !next[index]
      return next
    })
  }
  
  if (!isOpen) return null
  
  const tabs = ['Trade Entry', 'Pre-trade', 'Post-trade', 'Checklist', 'Screenshots']
  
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
            NEW <span style={{ color: 'var(--blue)' }}>TRADE</span>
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
          {/* Tabs */}
          <div 
            className="flex mb-6 rounded-[10px] overflow-hidden"
            style={{ border: '1px solid var(--border)' }}
          >
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className="flex-1 py-2.5 px-2 text-center cursor-pointer text-[11px] font-bold tracking-[1px] uppercase transition-all"
                style={{ 
                  background: activeTab === i ? 'var(--blue)' : 'transparent',
                  color: activeTab === i ? '#fff' : 'var(--text3)'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Tab Content */}
          {activeTab === 0 && (
            <TradeEntryTab
              pair={pair} setPair={setPair}
              type={type} setType={setType}
              entry={entry} setEntry={setEntry}
              exit={exit} setExit={setExit}
              sl={sl} setSl={setSl}
              tp={tp} setTp={setTp}
              lots={lots} setLots={setLots}
              tf={tf} setTf={setTf}
              date={date} setDate={setDate}
              closeDate={closeDate} setCloseDate={setCloseDate}
              setup={setup} setSetup={setSetup}
              session={session} setSession={setSession}
              notes={notes} setNotes={setNotes}
              pnlData={pnlData}
              result={result}
            />
          )}
          
          {activeTab === 1 && (
            <PreTradeTab
              bias={bias} setBias={setBias}
              htf={htf} setHtf={setHtf}
              preAnalysis={preAnalysis} setPreAnalysis={setPreAnalysis}
              riskAmt={riskAmt} setRiskAmt={setRiskAmt}
              confluence={confluence} setConfluence={setConfluence}
              expectation={expectation} setExpectation={setExpectation}
              rrValue={rrValue}
            />
          )}
          
          {activeTab === 2 && (
            <PostTradeTab
              execRating={execRating} setExecRating={setExecRating}
              overallRating={overallRating} setOverallRating={setOverallRating}
              selectedEmotions={selectedEmotions} toggleEmotion={toggleEmotion}
              postReview={postReview} setPostReview={setPostReview}
              lessons={lessons} setLessons={setLessons}
              wentWell={wentWell} setWentWell={setWentWell}
              improve={improve} setImprove={setImprove}
              exitReason={exitReason} setExitReason={setExitReason}
            />
          )}
          
          {activeTab === 3 && (
            <ChecklistTab
              checkedItems={checkedItems}
              toggleCheckItem={toggleCheckItem}
            />
          )}
          
          {activeTab === 4 && (
            <ScreenshotsTab
              screenshots={screenshots}
              setScreenshots={setScreenshots}
              handleScreenshots={handleScreenshots}
              chartPattern={chartPattern}
              setChartPattern={setChartPattern}
            />
          )}
        </div>
        
        {/* Footer */}
        <div 
          className="p-5 px-7 flex gap-3 justify-end"
          style={{ borderTop: '1px solid var(--border2)' }}
        >
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg font-rajdhani text-[13px] font-bold tracking-[1px] cursor-pointer transition-all"
            style={{ 
              background: 'none',
              border: '1px solid var(--border)',
              color: 'var(--text2)'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-lg font-rajdhani text-[13px] font-bold tracking-[1px] cursor-pointer transition-all text-white"
            style={{ 
              background: 'var(--blue)',
              boxShadow: '0 4px 16px rgba(0,87,255,0.3)'
            }}
          >
            SAVE TRADE
          </button>
        </div>
      </div>
    </div>
  )
}

// Form Input Component
function FormInput({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  placeholder,
  isMono = false,
  step
}: { 
  label: string
  type?: string
  value: string
  onChange: (val: string) => void
  placeholder?: string
  isMono?: boolean
  step?: string
}) {
  return (
    <div>
      <label 
        className="block text-[10px] tracking-[2px] uppercase mb-1.5"
        style={{ color: 'var(--text3)' }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        step={step}
        className={`w-full py-2.5 px-3 rounded-lg text-[14px] outline-none transition-all ${isMono ? 'font-mono' : 'font-rajdhani'}`}
        style={{ 
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          color: 'var(--text)'
        }}
      />
    </div>
  )
}

// Form Select Component
function FormSelect({ 
  label, 
  value, 
  onChange, 
  options 
}: { 
  label: string
  value: string
  onChange: (val: string) => void
  options: string[] | { label: string; options: string[] }[]
}) {
  const isGrouped = Array.isArray(options) && options.length > 0 && typeof options[0] === 'object'
  
  return (
    <div>
      <label 
        className="block text-[10px] tracking-[2px] uppercase mb-1.5"
        style={{ color: 'var(--text3)' }}
      >
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none cursor-pointer appearance-none"
        style={{ 
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          color: 'var(--text)'
        }}
      >
        {isGrouped ? (
          (options as { label: string; options: string[] }[]).map(group => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </optgroup>
          ))
        ) : (
          (options as string[]).map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))
        )}
      </select>
    </div>
  )
}

// Trade Entry Tab
interface TradeEntryTabProps {
  pair: string; setPair: (v: string) => void
  type: 'buy' | 'sell'; setType: (v: 'buy' | 'sell') => void
  entry: string; setEntry: (v: string) => void
  exit: string; setExit: (v: string) => void
  sl: string; setSl: (v: string) => void
  tp: string; setTp: (v: string) => void
  lots: string; setLots: (v: string) => void
  tf: string; setTf: (v: string) => void
  date: string; setDate: (v: string) => void
  closeDate: string; setCloseDate: (v: string) => void
  setup: string; setSetup: (v: string) => void
  session: string; setSession: (v: string) => void
  notes: string; setNotes: (v: string) => void
  pnlData: { pnl: number; pips: number; dollarPerPip: number } | null
  result: 'WIN' | 'LOSS' | 'BE' | null
}

function TradeEntryTab(props: TradeEntryTabProps) {
  const pairOptions = [
    { label: 'Major Pairs', options: PAIRS.major },
    { label: 'Cross Pairs', options: PAIRS.cross },
    { label: 'Metals', options: PAIRS.metals },
    { label: 'Crypto', options: PAIRS.crypto },
  ]
  
  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        <FormSelect 
          label="Pair / Instrument" 
          value={props.pair} 
          onChange={props.setPair}
          options={pairOptions}
        />
        <FormSelect 
          label="Direction" 
          value={props.type} 
          onChange={(v) => props.setType(v as 'buy' | 'sell')}
          options={['buy', 'sell']}
        />
        <FormInput 
          label="Entry Price" 
          type="number" 
          value={props.entry} 
          onChange={props.setEntry}
          placeholder="1.08500"
          isMono
          step="0.00001"
        />
        <FormInput 
          label="Exit Price" 
          type="number" 
          value={props.exit} 
          onChange={props.setExit}
          placeholder="1.09000"
          isMono
          step="0.00001"
        />
        <FormInput 
          label="Stop Loss" 
          type="number" 
          value={props.sl} 
          onChange={props.setSl}
          placeholder="1.08200"
          isMono
          step="0.00001"
        />
        <FormInput 
          label="Take Profit" 
          type="number" 
          value={props.tp} 
          onChange={props.setTp}
          placeholder="1.09200"
          isMono
          step="0.00001"
        />
        <FormInput 
          label="Lot Size" 
          type="number" 
          value={props.lots} 
          onChange={props.setLots}
          placeholder="0.10"
          isMono
          step="0.01"
        />
        <FormSelect 
          label="Timeframe" 
          value={props.tf} 
          onChange={props.setTf}
          options={TIMEFRAMES}
        />
        <FormInput 
          label="Open Date & Time" 
          type="datetime-local" 
          value={props.date} 
          onChange={props.setDate}
        />
        <FormInput 
          label="Close Date & Time" 
          type="datetime-local" 
          value={props.closeDate} 
          onChange={props.setCloseDate}
        />
        <FormInput 
          label="Setup Name" 
          value={props.setup} 
          onChange={props.setSetup}
          placeholder="Enter setup name..."
        />
        <FormInput 
          label="Session" 
          value={props.session} 
          onChange={props.setSession}
          placeholder="Enter session..."
        />
        <div className="col-span-2">
          <label 
            className="block text-[10px] tracking-[2px] uppercase mb-1.5"
            style={{ color: 'var(--text3)' }}
          >
            Trade Notes
          </label>
          <textarea
            value={props.notes}
            onChange={(e) => props.setNotes(e.target.value)}
            placeholder="Describe your trade rationale..."
            className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[80px]"
            style={{ 
              background: 'var(--bg2)',
              border: '1px solid var(--border)',
              color: 'var(--text)'
            }}
          />
        </div>
      </div>
      
      {/* PnL Preview */}
      <div 
        className="grid grid-cols-4 gap-3 mt-4 p-4 rounded-[10px]"
        style={{ background: 'var(--bg2)', border: '1px solid var(--border)' }}
      >
        <div className="text-center">
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>P&L ($)</div>
          <div 
            className="font-mono text-[18px] font-bold"
            style={{ 
              color: props.pnlData 
                ? props.pnlData.pnl > 0 ? 'var(--green)' 
                : props.pnlData.pnl < 0 ? 'var(--red)' 
                : 'var(--text)' 
                : 'var(--text)'
            }}
          >
            {props.pnlData ? `${props.pnlData.pnl >= 0 ? '+$' : '-$'}${Math.abs(props.pnlData.pnl).toFixed(2)}` : '-'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>Pips</div>
          <div 
            className="font-mono text-[18px] font-bold"
            style={{ 
              color: props.pnlData 
                ? props.pnlData.pips > 0 ? 'var(--green)' 
                : props.pnlData.pips < 0 ? 'var(--red)' 
                : 'var(--text)' 
                : 'var(--text)'
            }}
          >
            {props.pnlData ? `${props.pnlData.pips >= 0 ? '+' : ''}${props.pnlData.pips.toFixed(1)}` : '-'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>$/pip (your lot)</div>
          <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--blue)' }}>
            {props.pnlData ? `$${Math.abs(props.pnlData.dollarPerPip).toFixed(2)}/pip` : '-'}
          </div>
        </div>
        <div className="text-center">
          <div className="text-[9px] tracking-[2px] uppercase mb-1" style={{ color: 'var(--text3)' }}>Result</div>
          <div 
            className="font-mono text-[18px] font-bold"
            style={{ 
              color: props.result 
                ? props.result === 'WIN' ? 'var(--green)' 
                : props.result === 'LOSS' ? 'var(--red)' 
                : 'var(--gold)' 
                : 'var(--text)'
            }}
          >
            {props.result || '-'}
          </div>
        </div>
      </div>
    </div>
  )
}

// Pre-Trade Tab
interface PreTradeTabProps {
  bias: string; setBias: (v: string) => void
  htf: string; setHtf: (v: string) => void
  preAnalysis: string; setPreAnalysis: (v: string) => void
  riskAmt: string; setRiskAmt: (v: string) => void
  confluence: string; setConfluence: (v: string) => void
  expectation: string; setExpectation: (v: string) => void
  rrValue: number | null
}

function PreTradeTab(props: PreTradeTabProps) {
  const rrPct = props.rrValue ? 100 / (1 + props.rrValue) : 50
  
  return (
    <div className="grid grid-cols-2 gap-4">
      <FormSelect 
        label="Market Bias" 
        value={props.bias} 
        onChange={props.setBias}
        options={['Bullish', 'Bearish', 'Neutral/Ranging']}
      />
      <FormSelect 
        label="Higher TF Trend" 
        value={props.htf} 
        onChange={props.setHtf}
        options={['Uptrend', 'Downtrend', 'Sideways']}
      />
      <div className="col-span-2">
        <label 
          className="block text-[10px] tracking-[2px] uppercase mb-1.5"
          style={{ color: 'var(--text3)' }}
        >
          Pre-Trade Analysis
        </label>
        <textarea
          value={props.preAnalysis}
          onChange={(e) => props.setPreAnalysis(e.target.value)}
          placeholder="Market structure, key levels, confluence factors..."
          className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[100px]"
          style={{ 
            background: 'var(--bg2)',
            border: '1px solid var(--border)',
            color: 'var(--text)'
          }}
        />
      </div>
      
      {/* RR Visual */}
      <div className="col-span-2">
        <label 
          className="block text-[10px] tracking-[2px] uppercase mb-1.5"
          style={{ color: 'var(--text3)' }}
        >
          Risk : Reward Ratio
        </label>
        <div 
          className="flex items-center gap-3 p-4 rounded-[10px] mt-2"
          style={{ background: 'var(--bg2)' }}
        >
          <span className="font-mono text-[14px] font-bold whitespace-nowrap" style={{ color: 'var(--text)' }}>
            {props.rrValue ? `1 : ${props.rrValue}` : '--'}
          </span>
          <div 
            className="flex-1 h-4 rounded-lg overflow-hidden flex"
            style={{ background: 'var(--bg3)' }}
          >
            <div 
              className="h-full transition-all"
              style={{ width: `${rrPct}%`, background: 'var(--red)' }}
            />
            <div 
              className="h-full transition-all"
              style={{ width: `${100 - rrPct}%`, background: 'var(--green)' }}
            />
          </div>
        </div>
      </div>
      
      <FormInput 
        label="Planned Risk ($)" 
        type="number" 
        value={props.riskAmt} 
        onChange={props.setRiskAmt}
        placeholder="100"
      />
      <FormInput 
        label="Confluences (count)" 
        type="number" 
        value={props.confluence} 
        onChange={props.setConfluence}
        placeholder="3"
      />
      <div className="col-span-2">
        <label 
          className="block text-[10px] tracking-[2px] uppercase mb-1.5"
          style={{ color: 'var(--text3)' }}
        >
          Trade Expectation
        </label>
        <textarea
          value={props.expectation}
          onChange={(e) => props.setExpectation(e.target.value)}
          placeholder="What do you expect to happen?"
          className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[80px]"
          style={{ 
            background: 'var(--bg2)',
            border: '1px solid var(--border)',
            color: 'var(--text)'
          }}
        />
      </div>
    </div>
  )
}

// Post-Trade Tab
interface PostTradeTabProps {
  execRating: number; setExecRating: (v: number) => void
  overallRating: number; setOverallRating: (v: number) => void
  selectedEmotions: string[]; toggleEmotion: (e: string) => void
  postReview: string; setPostReview: (v: string) => void
  lessons: string; setLessons: (v: string) => void
  wentWell: string; setWentWell: (v: string) => void
  improve: string; setImprove: (v: string) => void
  exitReason: string; setExitReason: (v: string) => void
}

function PostTradeTab(props: PostTradeTabProps) {
  return (
    <div>
      {/* Execution Rating */}
      <div className="mb-4">
        <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
          Execution Quality (1–5 stars)
        </label>
        <div className="flex gap-1 mt-1.5">
          {[1,2,3,4,5].map(i => (
            <span 
              key={i}
              onClick={() => props.setExecRating(i)}
              className="text-[22px] cursor-pointer transition-transform hover:scale-125"
              style={{ color: i <= props.execRating ? 'var(--gold)' : 'var(--text3)' }}
            >
              ★
            </span>
          ))}
        </div>
      </div>
      
      {/* Emotions */}
      <div className="mb-4">
        <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
          Emotions During Trade
        </label>
        <div className="flex flex-wrap gap-2 mt-2">
          {EMOTIONS.map(emotion => (
            <button
              key={emotion}
              onClick={() => props.toggleEmotion(emotion)}
              className="py-1.5 px-3.5 rounded-full text-[12px] font-bold cursor-pointer transition-all"
              style={{ 
                background: props.selectedEmotions.includes(emotion) ? 'var(--blue)' : 'transparent',
                border: `1px solid ${props.selectedEmotions.includes(emotion) ? 'var(--blue)' : 'var(--border)'}`,
                color: props.selectedEmotions.includes(emotion) ? '#fff' : 'var(--text2)'
              }}
            >
              {emotion}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
            Post-Trade Review
          </label>
          <textarea
            value={props.postReview}
            onChange={(e) => props.setPostReview(e.target.value)}
            placeholder="What happened? Did price follow your plan?"
            className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[100px]"
            style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
        </div>
        <div className="col-span-2">
          <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
            Lessons Learned
          </label>
          <textarea
            value={props.lessons}
            onChange={(e) => props.setLessons(e.target.value)}
            placeholder="What did you learn from this trade?"
            className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[80px]"
            style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
            What Went Well
          </label>
          <textarea
            value={props.wentWell}
            onChange={(e) => props.setWentWell(e.target.value)}
            placeholder="Good execution aspects..."
            className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[80px]"
            style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
        </div>
        <div>
          <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
            What to Improve
          </label>
          <textarea
            value={props.improve}
            onChange={(e) => props.setImprove(e.target.value)}
            placeholder="Areas to work on..."
            className="w-full py-2.5 px-3 rounded-lg font-rajdhani text-[14px] outline-none resize-y min-h-[80px]"
            style={{ background: 'var(--bg2)', border: '1px solid var(--border)', color: 'var(--text)' }}
          />
        </div>
        <FormSelect 
          label="Exit Reason" 
          value={props.exitReason} 
          onChange={props.setExitReason}
          options={['Hit TP', 'Hit SL', 'Manual Close (Profit)', 'Manual Close (Loss)', 'Breakeven', 'Trailing Stop']}
        />
        <div>
          <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
            Overall Rating (1–5)
          </label>
          <div className="flex gap-1 mt-1.5">
            {[1,2,3,4,5].map(i => (
              <span 
                key={i}
                onClick={() => props.setOverallRating(i)}
                className="text-[22px] cursor-pointer transition-transform hover:scale-125"
                style={{ color: i <= props.overallRating ? 'var(--gold)' : 'var(--text3)' }}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Checklist Tab
interface ChecklistTabProps {
  checkedItems: boolean[]
  toggleCheckItem: (index: number) => void
}

function ChecklistTab({ checkedItems, toggleCheckItem }: ChecklistTabProps) {
  const score = checkedItems.filter(Boolean).length
  
  return (
    <div>
      <p className="text-[13px] mb-4" style={{ color: 'var(--text3)' }}>
        Complete your pre/post trade checklist for discipline tracking:
      </p>
      <div className="flex flex-col gap-2">
        {CHECKLIST_ITEMS.map((item, i) => (
          <div
            key={i}
            onClick={() => toggleCheckItem(i)}
            className="flex items-center gap-2.5 p-2.5 px-3.5 rounded-lg cursor-pointer transition-all"
            style={{ 
              background: 'var(--bg2)',
              border: '1px solid var(--border2)'
            }}
          >
            <input 
              type="checkbox" 
              checked={checkedItems[i]} 
              onChange={() => {}}
              className="w-4 h-4 cursor-pointer"
              style={{ accentColor: 'var(--blue)' }}
            />
            <span 
              className={`text-[13px] font-semibold ${checkedItems[i] ? 'line-through opacity-70' : ''}`}
              style={{ color: checkedItems[i] ? 'var(--green)' : 'var(--text2)' }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
      <div 
        className="mt-4 p-3 rounded-lg flex justify-between items-center"
        style={{ background: 'var(--bg2)' }}
      >
        <span className="text-[12px]" style={{ color: 'var(--text3)' }}>Checklist Score</span>
        <span className="font-mono text-[18px] font-bold" style={{ color: 'var(--blue)' }}>
          {score}/{CHECKLIST_ITEMS.length}
        </span>
      </div>
    </div>
  )
}

// Screenshots Tab
interface ScreenshotsTabProps {
  screenshots: string[]
  setScreenshots: (v: string[]) => void
  handleScreenshots: (e: React.ChangeEvent<HTMLInputElement>) => void
  chartPattern: string
  setChartPattern: (v: string) => void
}

function ScreenshotsTab(props: ScreenshotsTabProps) {
  return (
    <div>
      <div className="mb-4">
        <label className="block text-[10px] tracking-[2px] uppercase mb-1.5" style={{ color: 'var(--text3)' }}>
          Trade Screenshots
        </label>
        <label 
          className="block p-6 rounded-[10px] text-center cursor-pointer transition-all mt-2 hover:border-[var(--blue)]"
          style={{ 
            border: '2px dashed var(--border)',
          }}
        >
          <input 
            type="file" 
            multiple 
            accept="image/*" 
            onChange={props.handleScreenshots}
            className="hidden"
          />
          <div className="text-[32px] mb-2" style={{ color: 'var(--text3)' }}>📷</div>
          <div className="text-[12px]" style={{ color: 'var(--text3)' }}>
            Click to upload trade screenshots
            <br />
            <small>PNG, JPG, WEBP supported</small>
          </div>
        </label>
        
        {props.screenshots.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {props.screenshots.map((src, i) => (
              <div 
                key={i} 
                className="relative w-20 h-15 rounded-md overflow-hidden"
                style={{ border: '1px solid var(--border)' }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
                <button
                  onClick={() => props.setScreenshots(props.screenshots.filter((_, j) => j !== i))}
                  className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full text-[10px] flex items-center justify-center text-white cursor-pointer"
                  style={{ background: 'var(--red)' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      <FormSelect 
        label="Chart Pattern Tag" 
        value={props.chartPattern} 
        onChange={props.setChartPattern}
        options={['None', 'Double Top/Bottom', 'Head & Shoulders', 'Flag/Pennant', 'Triangle', 'Wedge', 'Cup & Handle', 'Supply/Demand Zone']}
      />
    </div>
  )
}
