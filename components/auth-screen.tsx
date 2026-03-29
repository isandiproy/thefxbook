'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'

export function AuthScreen() {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin')
  const [error, setError] = useState('')
  
  // Sign In form state
  const [siEmail, setSiEmail] = useState('')
  const [siPass, setSiPass] = useState('')
  
  // Sign Up form state
  const [suName, setSuName] = useState('')
  const [suEmail, setSuEmail] = useState('')
  const [suPass, setSuPass] = useState('')
  
  const { signIn, signUp } = useAppStore()
  
  const handleSignIn = () => {
    setError('')
    const result = signIn(siEmail, siPass)
    if (!result.success) {
      setError(result.error || 'Sign in failed')
    }
  }
  
  const handleSignUp = () => {
    setError('')
    const result = signUp(suName, suEmail, suPass)
    if (!result.success) {
      setError(result.error || 'Sign up failed')
    }
  }
  
  const handleGoogleSignIn = () => {
    // Demo Google sign-in
    const mockEmail = 'google.user@gmail.com'
    const mockName = 'Google User'
    
    const result = signUp(mockName, mockEmail, 'google_oauth')
    if (!result.success) {
      signIn(mockEmail, 'google_oauth')
    }
  }
  
  return (
    <div 
      id="authScreen"
      className="flex items-center justify-center min-h-screen relative overflow-hidden"
      style={{ background: '#2a2d35' }}
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 0%, rgba(0,87,255,0.12) 0%, transparent 70%)'
        }}
      />
      
      {/* Background grid */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,87,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,87,255,0.06) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Auth box */}
      <div 
        className="relative z-10 rounded-[20px] p-12 w-[420px] max-w-[95vw]"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          boxShadow: '0 0 80px rgba(0,87,255,0.15), var(--shadow)'
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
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
            className="text-[11px] tracking-[3px] uppercase mt-1"
            style={{ color: 'var(--text3)' }}
          >
            Professional Forex Trading Journal
          </p>
        </div>
        
        {/* Tabs */}
        <div 
          className="flex mb-7 rounded-lg overflow-hidden"
          style={{ border: '1px solid var(--border)' }}
        >
          <button
            className={`flex-1 py-2.5 text-center cursor-pointer text-[13px] font-bold tracking-[1px] transition-all ${
              activeTab === 'signin' ? 'text-white' : ''
            }`}
            style={{ 
              background: activeTab === 'signin' ? 'var(--blue)' : 'transparent',
              color: activeTab === 'signin' ? '#fff' : 'var(--text3)'
            }}
            onClick={() => { setActiveTab('signin'); setError('') }}
          >
            Sign In
          </button>
          <button
            className={`flex-1 py-2.5 text-center cursor-pointer text-[13px] font-bold tracking-[1px] transition-all`}
            style={{ 
              background: activeTab === 'signup' ? 'var(--blue)' : 'transparent',
              color: activeTab === 'signup' ? '#fff' : 'var(--text3)'
            }}
            onClick={() => { setActiveTab('signup'); setError('') }}
          >
            Sign Up
          </button>
        </div>
        
        {/* Sign In Form */}
        {activeTab === 'signin' && (
          <div>
            <div className="mb-4">
              <label 
                className="block text-[11px] tracking-[2px] uppercase mb-1.5"
                style={{ color: 'var(--text3)' }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="trader@email.com"
                value={siEmail}
                onChange={(e) => setSiEmail(e.target.value)}
                className="w-full py-3 px-3.5 rounded-lg font-rajdhani text-[15px] outline-none transition-all"
                style={{ 
                  background: 'var(--bg2)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--blue)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
            <div className="mb-4">
              <label 
                className="block text-[11px] tracking-[2px] uppercase mb-1.5"
                style={{ color: 'var(--text3)' }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={siPass}
                onChange={(e) => setSiPass(e.target.value)}
                className="w-full py-3 px-3.5 rounded-lg font-rajdhani text-[15px] outline-none transition-all"
                style={{ 
                  background: 'var(--bg2)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--blue)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                onKeyDown={(e) => e.key === 'Enter' && handleSignIn()}
              />
            </div>
            <button
              onClick={handleSignIn}
              className="w-full py-3.5 mt-2 rounded-lg font-bebas text-[20px] tracking-[3px] cursor-pointer transition-all text-white hover:translate-y-[-1px]"
              style={{ 
                background: 'var(--blue)', 
                boxShadow: '0 4px 20px rgba(0,87,255,0.4)'
              }}
            >
              SIGN IN
            </button>
          </div>
        )}
        
        {/* Sign Up Form */}
        {activeTab === 'signup' && (
          <div>
            <div className="mb-4">
              <label 
                className="block text-[11px] tracking-[2px] uppercase mb-1.5"
                style={{ color: 'var(--text3)' }}
              >
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                value={suName}
                onChange={(e) => setSuName(e.target.value)}
                className="w-full py-3 px-3.5 rounded-lg font-rajdhani text-[15px] outline-none transition-all"
                style={{ 
                  background: 'var(--bg2)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--blue)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
            <div className="mb-4">
              <label 
                className="block text-[11px] tracking-[2px] uppercase mb-1.5"
                style={{ color: 'var(--text3)' }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="trader@email.com"
                value={suEmail}
                onChange={(e) => setSuEmail(e.target.value)}
                className="w-full py-3 px-3.5 rounded-lg font-rajdhani text-[15px] outline-none transition-all"
                style={{ 
                  background: 'var(--bg2)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--blue)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
            </div>
            <div className="mb-4">
              <label 
                className="block text-[11px] tracking-[2px] uppercase mb-1.5"
                style={{ color: 'var(--text3)' }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="Min. 6 characters"
                value={suPass}
                onChange={(e) => setSuPass(e.target.value)}
                className="w-full py-3 px-3.5 rounded-lg font-rajdhani text-[15px] outline-none transition-all"
                style={{ 
                  background: 'var(--bg2)', 
                  border: '1px solid var(--border)',
                  color: 'var(--text)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--blue)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                onKeyDown={(e) => e.key === 'Enter' && handleSignUp()}
              />
            </div>
            <button
              onClick={handleSignUp}
              className="w-full py-3.5 mt-2 rounded-lg font-bebas text-[20px] tracking-[3px] cursor-pointer transition-all text-white hover:translate-y-[-1px]"
              style={{ 
                background: 'var(--blue)', 
                boxShadow: '0 4px 20px rgba(0,87,255,0.4)'
              }}
            >
              CREATE ACCOUNT
            </button>
          </div>
        )}
        
        {/* Divider */}
        <div className="flex items-center gap-3 my-5" style={{ color: 'var(--text3)' }}>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <span className="text-[12px]">or continue with</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>
        
        {/* Google Button */}
        <button
          onClick={handleGoogleSignIn}
          className="w-full py-3 rounded-lg font-rajdhani text-[14px] font-semibold cursor-pointer transition-all flex items-center justify-center gap-2.5"
          style={{ 
            background: 'var(--card2)', 
            border: '1px solid var(--border)',
            color: 'var(--text)'
          }}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
        
        {/* Error message */}
        {error && (
          <div className="text-center mt-2 text-[12px]" style={{ color: 'var(--red)' }}>
            {error}
          </div>
        )}
      </div>
    </div>
  )
}
