'use client'

import { logout } from '@/app/actions/auth'
import { useTransition } from 'react'

export default function LogoutButton() {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      onClick={() => startTransition(() => logout())}
      disabled={isPending}
      className="text-sm font-medium px-4 py-1.5 rounded-full text-slate-300 border border-white/10 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all disabled:opacity-50"
    >
      {isPending ? 'Logging out…' : 'Log out'}
    </button>
  )
}
