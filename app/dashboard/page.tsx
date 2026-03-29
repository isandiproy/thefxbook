'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Sidebar } from '@/components/sidebar'
import { Dashboard } from '@/components/dashboard'
import { TradeLog } from '@/components/trade-log'
import { TradeCalendar } from '@/components/trade-calendar'
import { Analytics } from '@/components/analytics'
import { LotCalculator } from '@/components/lot-calculator'
import { TradeModal } from '@/components/trade-modal'
import { TradeDetailModal } from '@/components/trade-detail-modal'
import type { Trade } from '@/lib/types'
import type { User } from '@supabase/supabase-js'

export default function DashboardPage() {
  const { theme } = useAppStore()
  const [activePage, setActivePage] = useState('dashboard')
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false)
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  
  // Check authentication
  useEffect(() => {
    const supabase = createClient()
    
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)
      setLoading(false)
      setMounted(true)
    }
    
    checkUser()
    
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        router.push('/auth/login')
      } else if (session?.user) {
        setUser(session.user)
      }
    })
    
    return () => {
      subscription.unsubscribe()
    }
  }, [router])
  
  // Apply theme on mount and change
  useEffect(() => {
    if (mounted) {
      if (theme === 'light') {
        document.body.classList.add('light-mode')
      } else {
        document.body.classList.remove('light-mode')
      }
    }
  }, [theme, mounted])
  
  const handleViewTrade = (trade: Trade) => {
    setSelectedTrade(trade)
    setIsDetailModalOpen(true)
  }
  
  // Show loading state
  if (loading || !mounted) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ background: 'var(--bg)' }}
      >
        <div className="text-center">
          <div>
            <span 
              className="font-bebas text-[56px] leading-none tracking-[4px]"
              style={{ color: 'var(--blue)', textShadow: '0 0 30px var(--blue-glow)' }}
            >
              FX
            </span>
            <span 
              className="font-bebas text-[56px] leading-none tracking-[4px]"
              style={{ color: 'var(--white)' }}
            >
              Book
            </span>
          </div>
          <p 
            className="text-[11px] tracking-[3px] uppercase mt-2"
            style={{ color: 'var(--text3)' }}
          >
            Loading...
          </p>
        </div>
      </div>
    )
  }
  
  // Render app
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar 
          activePage={activePage} 
          onPageChange={setActivePage}
          user={user}
        />
        
        {/* Main Content */}
        <main 
          className="ml-[220px] flex-1 p-6 min-h-screen"
          style={{ background: 'var(--bg)' }}
        >
          {activePage === 'dashboard' && (
            <Dashboard 
              onNewTrade={() => setIsTradeModalOpen(true)}
              onViewTrade={handleViewTrade}
            />
          )}
          
          {activePage === 'trades' && (
            <TradeLog 
              onNewTrade={() => setIsTradeModalOpen(true)}
              onViewTrade={handleViewTrade}
            />
          )}
          
          {activePage === 'calendar' && <TradeCalendar />}
          
          {activePage === 'analytics' && <Analytics />}
          
          {activePage === 'calculator' && <LotCalculator />}
        </main>
      </div>
      
      {/* Trade Modal */}
      <TradeModal 
        isOpen={isTradeModalOpen} 
        onClose={() => setIsTradeModalOpen(false)} 
      />
      
      {/* Trade Detail Modal */}
      <TradeDetailModal
        trade={selectedTrade}
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false)
          setSelectedTrade(null)
        }}
      />
    </div>
  )
}
