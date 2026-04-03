import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { renderTiptapHTML } from '@/lib/tiptap/renderHTML'

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('posts')
    .select('id, title, content, created_at, published, profiles(username, bio)')
    .eq('slug', slug)
    .maybeSingle()

  if (!post || !post.published) notFound()

  const author = Array.isArray(post.profiles) ? post.profiles[0] : post.profiles
  const html = renderTiptapHTML(post.content as Record<string, unknown>)
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--dark-navy)' }}>
        {post.title}
      </h1>
      <div className="flex items-center gap-2 text-sm mb-8" style={{ color: 'var(--gray-text)' }}>
        <Link
          href={`/authors/${author?.username}`}
          className="font-medium hover:underline"
          style={{ color: 'var(--blue-primary)' }}
        >
          {author?.username}
        </Link>
        <span>·</span>
        <time>{date}</time>
      </div>
      <div
        className="prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
