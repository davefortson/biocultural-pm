'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'

export default function LoginPage() {
  const t = useTranslations('auth')
  const router = useRouter()
  const supabase = createClient()
  const isDemoMode = !isSupabaseConfigured()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'password' | 'magic'>('password')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)

    try {
      if (mode === 'password') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) {
          setError(error.message)
        } else {
          router.push('/')
          router.refresh()
        }
      } else {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        })
        if (error) {
          setError(error.message)
        } else {
          setSuccess(t('emailSent'))
        }
      }
    } catch {
      setError('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-regen-darker flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-regen-dark rounded-xl shadow-2xl overflow-hidden">
          {/* Regen green accent line */}
          <div className="h-1 bg-regen-green" />

          <div className="p-8">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white">
                Biocultural PM
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                {t('loginSubtitle')}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-300 mb-1.5"
                >
                  {t('email')}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-700 bg-regen-darker px-4 py-2.5 text-white placeholder-gray-500 focus:border-regen-green focus:ring-1 focus:ring-regen-green outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password (only in password mode) */}
              {mode === 'password' && (
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-300 mb-1.5"
                  >
                    {t('password')}
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-700 bg-regen-darker px-4 py-2.5 text-white placeholder-gray-500 focus:border-regen-green focus:ring-1 focus:ring-regen-green outline-none transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              )}

              {/* Error message */}
              {error && (
                <div className="rounded-lg bg-red-900/30 border border-red-800 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {/* Success message */}
              {success && (
                <div className="rounded-lg bg-regen-green/10 border border-regen-green/30 px-4 py-3 text-sm text-regen-green-200">
                  {success}
                </div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-regen-green px-4 py-2.5 text-sm font-semibold text-white hover:bg-regen-green-500 focus:outline-none focus:ring-2 focus:ring-regen-green focus:ring-offset-2 focus:ring-offset-regen-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading
                  ? '...'
                  : mode === 'password'
                    ? t('signInWithPassword')
                    : t('magicLink')}
              </button>
            </form>

            {/* Demo mode bypass */}
            {isDemoMode && (
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-700" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-regen-dark px-2 text-gray-500">Demo Mode</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    router.push('/')
                  }}
                  className="mt-4 w-full rounded-lg border border-regen-green/50 px-4 py-2.5 text-sm font-medium text-regen-green hover:bg-regen-green/10 transition-colors"
                >
                  Enter Demo Mode (No Supabase configured)
                </button>
              </div>
            )}

            {/* Toggle auth mode */}
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'password' ? 'magic' : 'password')
                  setError(null)
                  setSuccess(null)
                }}
                className="text-sm text-regen-green-300 hover:text-regen-green-200 transition-colors"
              >
                {mode === 'password' ? t('magicLink') : t('signInWithPassword')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
