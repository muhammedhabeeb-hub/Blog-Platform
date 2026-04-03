'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { login, signUp } from '@/app/actions/auth'

type Mode = 'login' | 'signup'

interface AuthFormProps {
  mode: Mode
}

const initialState = { error: undefined as string | undefined }

export default function AuthForm({ mode }: AuthFormProps) {
  const action = mode === 'login' ? login : signUp
  const [state, formAction, isPending] = useActionState(
    async (_prev: typeof initialState, formData: FormData) => {
      const result = await action(formData)
      return result ?? initialState
    },
    initialState
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] px-4 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-sky-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-xl p-8 shadow-2xl shadow-black/40">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-violet-500/30">
                B
              </div>
              <span className="text-sm font-semibold text-white">
                Blog<span className="text-sky-400">Platform</span>
              </span>
            </Link>
          </div>

          <h1 className="text-xl font-bold text-white text-center mb-1">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-sm text-slate-500 text-center mb-6">
            {mode === 'login'
              ? 'Sign in to continue writing'
              : 'Join thousands of writers today'}
          </p>

          <form action={formAction} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-slate-400 mb-1.5"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-500/50 focus:bg-white/[0.06] transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-medium text-slate-400 mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                minLength={6}
                placeholder={mode === 'login' ? '••••••••' : 'Min. 6 characters'}
                className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-sky-500/50 focus:bg-white/[0.06] transition-all"
              />
            </div>

            {state?.error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-3.5 py-2.5 text-sm text-red-400">
                {state.error}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isPending
                ? mode === 'login'
                  ? 'Signing in…'
                  : 'Creating account…'
                : mode === 'login'
                ? 'Sign in'
                : 'Create account'}
            </button>
          </form>

          <p className="mt-5 text-sm text-center text-slate-500">
            {mode === 'login' ? (
              <>
                Don&apos;t have an account?{' '}
                <Link
                  href="/signup"
                  className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Link
                  href="/login"
                  className="text-sky-400 hover:text-sky-300 font-medium transition-colors"
                >
                  Log in
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  )
}
