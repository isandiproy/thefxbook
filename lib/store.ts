'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Trade } from './types'

interface AppStore {
  // Theme state
  theme: 'dark' | 'light'
  
  // Trade state
  trades: Trade[]
  
  // Theme actions
  toggleTheme: () => void
  
  // Trade actions
  addTrade: (trade: Trade) => void
  deleteTrade: (id: string) => void
  updateTrade: (id: string, updates: Partial<Trade>) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      theme: 'dark',
      trades: [],
      
      // Theme actions
      toggleTheme: () => {
        const { theme } = get()
        const newTheme = theme === 'dark' ? 'light' : 'dark'
        set({ theme: newTheme })
        
        // Update body class
        if (typeof document !== 'undefined') {
          if (newTheme === 'light') {
            document.body.classList.add('light-mode')
          } else {
            document.body.classList.remove('light-mode')
          }
        }
      },
      
      // Trade actions
      addTrade: (trade) => {
        const { trades } = get()
        const newTrades = [trade, ...trades]
        set({ trades: newTrades })
      },
      
      deleteTrade: (id) => {
        const { trades } = get()
        const newTrades = trades.filter(t => t.id !== id)
        set({ trades: newTrades })
      },
      
      updateTrade: (id, updates) => {
        const { trades } = get()
        const newTrades = trades.map(t => t.id === id ? { ...t, ...updates } : t)
        set({ trades: newTrades })
      },
    }),
    {
      name: 'fxbook-storage',
    }
  )
)
