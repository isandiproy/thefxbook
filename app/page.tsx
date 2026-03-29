import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { TrendingUp, BarChart3, Calendar, Calculator, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute top-2/3 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white tracking-wider" style={{ fontFamily: 'var(--font-bebas)' }}>
                FX BOOK
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/auth/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/5">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/sign-up">
                <Button className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.02em' }}>
              MASTER YOUR{' '}
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                TRADING JOURNEY
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              The professional trading journal that helps you track, analyze, and improve your forex trading performance with powerful insights.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white px-8 py-6 text-lg rounded-xl flex items-center gap-2">
                  Start Free Today
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline" className="border-white/10 text-gray-300 hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-32 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Trade Tracking"
              description="Log every trade with detailed entry/exit points, screenshots, and notes"
            />
            <FeatureCard
              icon={<BarChart3 className="w-8 h-8" />}
              title="Analytics"
              description="Deep insights into your win rate, profit factor, and trading patterns"
            />
            <FeatureCard
              icon={<Calendar className="w-8 h-8" />}
              title="Calendar View"
              description="Visualize your daily, weekly, and monthly performance at a glance"
            />
            <FeatureCard
              icon={<Calculator className="w-8 h-8" />}
              title="Lot Calculator"
              description="Calculate optimal position sizes based on your risk parameters"
            />
          </div>

          {/* Benefits Section */}
          <div className="mt-32">
            <h2 className="text-3xl font-bold text-white text-center mb-12" style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.02em' }}>
              WHY TRADERS CHOOSE FX BOOK
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <BenefitItem text="Track unlimited trades across all currency pairs" />
              <BenefitItem text="Advanced P&L calculations for forex, metals & crypto" />
              <BenefitItem text="Pre-trade and post-trade analysis tools" />
              <BenefitItem text="Emotional tracking and discipline scoring" />
              <BenefitItem text="Screenshot uploads with chart pattern tagging" />
              <BenefitItem text="Secure cloud storage for all your data" />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white" style={{ fontFamily: 'var(--font-bebas)' }}>
                FX BOOK
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} FX Book. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-[#12121a]/60 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:border-cyan-500/30 transition-colors">
      <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-xl flex items-center justify-center text-cyan-400 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.02em' }}>
        {title}
      </h3>
      <p className="text-gray-400 text-sm">
        {description}
      </p>
    </div>
  )
}

function BenefitItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 bg-[#12121a]/40 border border-white/5 rounded-xl p-4">
      <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
      <span className="text-gray-300">{text}</span>
    </div>
  )
}
