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
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Subtle top gradient */}
      <div className="absolute top-14 left-0 right-0 h-64 bg-gradient-to-b from-sky-500/5 to-transparent pointer-events-none" />

      <article className="relative max-w-2xl mx-auto px-4 py-12">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-8 group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          All posts
        </Link>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight tracking-tight">
          {post.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-slate-500 mb-10 pb-8 border-b border-white/5">
          <Link
            href={`/authors/${author?.username}`}
            className="font-medium text-sky-400 hover:text-sky-300 transition-colors"
          >
            @{author?.username}
          </Link>
          <span className="text-slate-700">·</span>
          <time className="tabular-nums">{date}</time>
        </div>

        {/* Content */}
        <div
          className="prose"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>
    </div>
  )
}
