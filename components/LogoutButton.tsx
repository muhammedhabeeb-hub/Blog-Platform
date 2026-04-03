'use client'

import { logout } from '@/app/actions/auth'
import { useTransition } from 'react'

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      onClick={() => startTransition(() => logout())}
      disabled={isPending}
      className="text-sm font-medium px-4 py-1.5 rounded text-white disabled:opacity-60"
      style={{ backgroundColor: 'var(--purple-secondary)' }}
    >
      {isPending ? 'Logging out...' : 'Log out'}
    </button>
  )
}
