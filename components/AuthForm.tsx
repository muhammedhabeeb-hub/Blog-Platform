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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
        <h1
          className="text-2xl font-bold mb-6"
          style={{ color: 'var(--dark-navy)' }}
        >
          {mode === 'login' ? 'Log in' : 'Create account'}
        </h1>

        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-1"
              style={{ color: 'var(--gray-text)' }}
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2"
              style={{ '--tw-ring-color': 'var(--blue-primary)' } as React.CSSProperties}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
              style={{ color: 'var(--gray-text)' }}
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
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2"
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-2 rounded text-sm font-semibold text-white disabled:opacity-60 transition-opacity"
            style={{ backgroundColor: 'var(--purple-secondary)' }}
          >
            {isPending
              ? mode === 'login'
                ? 'Logging in...'
                : 'Creating account...'
              : mode === 'login'
              ? 'Log in'
              : 'Create account'}
          </button>
        </form>

        <p className="mt-4 text-sm text-center" style={{ color: 'var(--gray-text)' }}>
          {mode === 'login' ? (
            <>
              No account?{' '}
              <Link href="/signup" style={{ color: 'var(--blue-primary)' }} className="hover:underline">
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Link href="/login" style={{ color: 'var(--blue-primary)' }} className="hover:underline">
                Log in
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
