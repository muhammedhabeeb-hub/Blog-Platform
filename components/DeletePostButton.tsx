'use client'

import { useTransition } from 'react'
import { deletePost } from '@/app/actions/posts'
import { useRouter } from 'next/navigation'

export default function DeletePostButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function handleDelete() {
    if (!window.confirm('Delete this post?')) return
    startTransition(async () => {
      await deletePost(id)
      router.refresh()
    })
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-sm text-red-500 hover:underline disabled:opacity-60"
    >
      {isPending ? 'Deleting...' : 'Delete'}
    </button>
  )
}
