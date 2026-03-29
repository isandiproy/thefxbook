'use client'

import { useAppStore } from '@/lib/store'
import { LayoutGrid, BarChart3, Calendar, Activity, Calculator, Power } from 'lucide-react'

interface SidebarProps {
  activePage: string
  onPageChange: (page: string) => void
}

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
  const { currentUser, signOut, toggleTheme, theme } = useAppStore()
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'trades', label: 'Trade Log', icon: BarChart3 },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: Activity },
  ]
  
  const toolItems = [
    { id: 'calculator', label: 'Calculator', icon: Calculator },
  ]
  
  const userInitial = currentUser?.name?.[0]?.toUpperCase() || 'T'
  
  return (
    <div 
      className="w-[220px] min-h-screen fixed top-0 left-0 z-50 flex flex-col"
      style={{ 
        background: 'var(--bg2)',
        borderRight: '1px solid var(--border2)'
      }}
    >
      {/* Logo */}
      <div 
        className="px-5 py-6 pb-5"
        style={{ borderBottom: '1px solid var(--border2)' }}
      >
        <div>
          <span 
            className="font-bebas text-[32px] tracking-[3px]"
            style={{ color: 'var(--blue)', textShadow: '0 0 20px var(--blue-glow)' }}
          >
            FX
          </span>
          <span 
            className="font-bebas text-[32px] tracking-[3px]"
            style={{ color: 'var(--white)' }}
          >
            Book
          </span>
        </div>
        <p 
          className="text-[9px] tracking-[2px] uppercase"
          style={{ color: 'var(--text3)' }}
        >
          Trading Journal
        </p>
      </div>
      
      {/* Navigation */}
      <div className="flex-1 py-4 overflow-y-auto">
        <div 
          className="px-5 py-2 pb-1 text-[9px] tracking-[2px] uppercase"
          style={{ color: 'var(--text3)' }}
        >
          Main
        </div>
        
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full flex items-center gap-2.5 px-5 py-2.5 cursor-pointer text-[13px] font-semibold tracking-[0.5px] transition-all border-l-[3px]`}
            style={{ 
              color: activePage === item.id ? 'var(--blue)' : 'var(--text2)',
              background: activePage === item.id ? 'rgba(0,87,255,0.06)' : 'transparent',
              borderLeftColor: activePage === item.id ? 'var(--blue)' : 'transparent'
            }}
          >
            <item.icon className="w-4 h-4 opacity-80" />
            <span>{item.label}</span>
          </button>
        ))}
        
        <div 
          className="px-5 py-2 pb-1 mt-4 text-[9px] tracking-[2px] uppercase"
          style={{ color: 'var(--text3)' }}
        >
          Tools
        </div>
        
        {toolItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full flex items-center gap-2.5 px-5 py-2.5 cursor-pointer text-[13px] font-semibold tracking-[0.5px] transition-all border-l-[3px]`}
            style={{ 
              color: activePage === item.id ? 'var(--blue)' : 'var(--text2)',
              background: activePage === item.id ? 'rgba(0,87,255,0.06)' : 'transparent',
              borderLeftColor: activePage === item.id ? 'var(--blue)' : 'transparent'
            }}
          >
            <item.icon className="w-4 h-4 opacity-80" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
      
      {/* Bottom section */}
      <div 
        className="p-4 px-5"
        style={{ borderTop: '1px solid var(--border2)' }}
      >
        {/* User chip */}
        <div 
          className="flex items-center gap-2.5 p-2 px-2.5 rounded-lg mb-3"
          style={{ 
            background: 'var(--card)',
            border: '1px solid var(--border2)'
          }}
        >
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center font-bebas text-[16px] text-white"
            style={{ background: 'var(--blue)' }}
          >
            {userInitial}
          </div>
          <div>
            <div className="text-[12px] font-semibold" style={{ color: 'var(--text)' }}>
              {currentUser?.name || 'Trader'}
            </div>
            <div className="text-[10px]" style={{ color: 'var(--text3)' }}>
              {currentUser?.email || '-'}
            </div>
          </div>
        </div>
        
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between p-2 px-2.5 cursor-pointer rounded-lg text-[12px] font-semibold"
          style={{ 
            background: 'var(--card)',
            border: '1px solid var(--border2)',
            color: 'var(--text2)'
          }}
        >
          <span>Light Mode</span>
          <div 
            className="w-9 h-5 rounded-[10px] relative transition-all"
            style={{ 
              background: theme === 'light' ? 'var(--blue)' : 'var(--bg3)'
            }}
          >
            <div 
              className="absolute top-[3px] w-3.5 h-3.5 rounded-full transition-all"
              style={{ 
                left: theme === 'light' ? '19px' : '3px',
                background: theme === 'light' ? '#fff' : 'var(--text3)'
              }}
            />
          </div>
        </button>
        
        {/* Logout button */}
        <button
          onClick={signOut}
          className="w-full mt-2 p-2 rounded-lg text-[12px] tracking-[1px] cursor-pointer transition-all hover:border-[var(--red)] hover:text-[var(--red)]"
          style={{ 
            background: 'none',
            border: '1px solid var(--border)',
            color: 'var(--text3)'
          }}
        >
          <Power className="w-3 h-3 inline mr-1" /> LOGOUT
        </button>
      </div>
    </div>
  )
}
