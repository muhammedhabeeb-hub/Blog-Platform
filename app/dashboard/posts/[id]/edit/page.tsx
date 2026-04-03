import { notFound, redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostEditor from '@/components/PostEditor'
import { updatePost } from '@/app/actions/posts'

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: post } = await supabase
    .from('posts')
    .select('id, title, content, published, author_id')
    .eq('id', id)
    .eq('author_id', user.id)
    .maybeSingle()

  if (!post) notFound()

  async function handleUpdate(formData: FormData) {
    'use server'
    return updatePost(id, formData)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--dark-navy)' }}>
        Edit Post
      </h1>
      <PostEditor
        initialTitle={post.title}
        initialContent={post.content as Record<string, unknown>}
        initialPublished={post.published}
        onSave={handleUpdate}
      />
    </div>
  )
}
