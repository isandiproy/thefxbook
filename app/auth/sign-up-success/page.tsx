import Link from 'next/link'
import { TrendingUp, Mail, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-white tracking-wider" style={{ fontFamily: 'var(--font-bebas)' }}>
              FX BOOK
            </span>
          </Link>
        </div>

        {/* Success Card */}
        <div className="bg-[#12121a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-10 h-10 text-cyan-400" />
          </div>

          <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-bebas)', letterSpacing: '0.05em' }}>
            CHECK YOUR EMAIL
          </h2>

          <p className="text-gray-400 mb-6">
            We&apos;ve sent you a confirmation link to verify your email address. Please check your inbox and click the link to activate your account.
          </p>

          <div className="bg-[#1a1a24] border border-white/10 rounded-xl p-4 mb-6">
            <p className="text-gray-500 text-sm">
              Didn&apos;t receive the email? Check your spam folder or try signing up again.
            </p>
          </div>

          <Link href="/auth/login">
            <Button className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold py-6 rounded-xl flex items-center justify-center gap-2 transition-all">
              Back to Sign In
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
