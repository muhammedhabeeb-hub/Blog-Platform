import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostEditor from '@/components/PostEditor'
import { createPost } from '@/app/actions/posts'

export default async function NewPostPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--dark-navy)' }}>
        New Post
      </h1>
      <PostEditor onSave={createPost} />
    </div>
  )
}
