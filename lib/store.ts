'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Trade, User } from './types'

interface AppStore {
  // Auth state
  users: Record<string, User>
  currentUser: User | null
  isAuthenticated: boolean
  
  // Theme state
  theme: 'dark' | 'light'
  
  // Trade state
  trades: Trade[]
  
  // Auth actions
  signUp: (name: string, email: string, password: string) => { success: boolean; error?: string }
  signIn: (email: string, password: string) => { success: boolean; error?: string }
  signOut: () => void
  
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
      users: {},
      currentUser: null,
      isAuthenticated: false,
      theme: 'dark',
      trades: [],
      
      // Auth actions
      signUp: (name, email, password) => {
        const { users } = get()
        
        if (!name || !email || !password) {
          return { success: false, error: 'Please fill all fields' }
        }
        if (password.length < 6) {
          return { success: false, error: 'Password min 6 characters' }
        }
        if (users[email]) {
          return { success: false, error: 'Email already registered' }
        }
        
        const newUser: User = {
          name,
          email,
          pass: password,
          createdAt: new Date().toISOString(),
          trades: []
        }
        
        set({
          users: { ...users, [email]: newUser },
          currentUser: newUser,
          isAuthenticated: true,
          trades: []
        })
        
        return { success: true }
      },
      
      signIn: (email, password) => {
        const { users } = get()
        
        if (!email || !password) {
          return { success: false, error: 'Please enter credentials' }
        }
        if (!users[email]) {
          return { success: false, error: 'Account not found' }
        }
        if (users[email].pass !== password) {
          return { success: false, error: 'Wrong password' }
        }
        
        const user = users[email]
        set({
          currentUser: user,
          isAuthenticated: true,
          trades: user.trades || []
        })
        
        return { success: true }
      },
      
      signOut: () => {
        set({
          currentUser: null,
          isAuthenticated: false,
          trades: []
        })
      },
      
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
        const { trades, currentUser, users } = get()
        const newTrades = [trade, ...trades]
        
        if (currentUser) {
          const updatedUser = { ...currentUser, trades: newTrades }
          set({
            trades: newTrades,
            currentUser: updatedUser,
            users: { ...users, [currentUser.email]: updatedUser }
          })
        } else {
          set({ trades: newTrades })
        }
      },
      
      deleteTrade: (id) => {
        const { trades, currentUser, users } = get()
        const newTrades = trades.filter(t => t.id !== id)
        
        if (currentUser) {
          const updatedUser = { ...currentUser, trades: newTrades }
          set({
            trades: newTrades,
            currentUser: updatedUser,
            users: { ...users, [currentUser.email]: updatedUser }
          })
        } else {
          set({ trades: newTrades })
        }
      },
      
      updateTrade: (id, updates) => {
        const { trades, currentUser, users } = get()
        const newTrades = trades.map(t => t.id === id ? { ...t, ...updates } : t)
        
        if (currentUser) {
          const updatedUser = { ...currentUser, trades: newTrades }
          set({
            trades: newTrades,
            currentUser: updatedUser,
            users: { ...users, [currentUser.email]: updatedUser }
          })
        } else {
          set({ trades: newTrades })
        }
      },
    }),
    {
      name: 'fxbook-storage',
    }
  )
)
