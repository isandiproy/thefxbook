'use client'

import { useState, useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import { AuthScreen } from '@/components/auth-screen'
import { Sidebar } from '@/components/sidebar'
import { Dashboard } from '@/components/dashboard'
import { TradeLog } from '@/components/trade-log'
import { TradeCalendar } from '@/components/trade-calendar'
import { Analytics } from '@/components/analytics'
import { LotCalculator } from '@/components/lot-calculator'
import { TradeModal } from '@/components/trade-modal'
import { TradeDetailModal } from '@/components/trade-detail-modal'
import type { Trade } from '@/lib/types'

export default function Home() {
  const { isAuthenticated, theme } = useAppStore()
  const [activePage, setActivePage] = useState('dashboard')
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false)
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  
  // Handle hydration
  useEffect(() => {
    setMounted(true)
  }, [])
  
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
  
  // Show loading state during hydration
  if (!mounted) {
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
  
  // Show auth screen if not authenticated
  if (!isAuthenticated) {
    return <AuthScreen />
  }
  
  // Render app
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar 
          activePage={activePage} 
          onPageChange={setActivePage} 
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
