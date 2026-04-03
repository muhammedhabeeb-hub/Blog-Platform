import { createClient } from '@/lib/supabase/server'
import PostCard from '@/components/PostCard'
import { extractPlainText } from '@/lib/tiptap/renderHTML'
import Link from 'next/link'

const marqueeItems = [
  'Thoughts & Ideas',
  'Developer Stories',
  'Tech Deep Dives',
  'Open Source',
  'Design & UX',
  'Engineering Culture',
  'Product Thinking',
  'Career Growth',
]

export default async function FeedPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, content, created_at, profiles(username)')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-4">
        {/* Background glow blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-1/4 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/20 bg-sky-500/5 text-sky-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            A platform for curious minds
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.1]">
            Ideas worth{' '}
            <span className="bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              sharing
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Discover stories, insights, and perspectives from developers and thinkers around the world.
          </p>

          <div className="flex items-center justify-center gap-3">
            <Link
              href="/signup"
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 transition-all shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:-translate-y-0.5"
            >
              Start writing
            </Link>
            <Link
              href="/login"
              className="px-6 py-2.5 rounded-full text-sm font-medium text-slate-400 border border-white/10 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="relative overflow-hidden border-y border-white/5 py-3 mb-16">
        <div className="flex gap-0 whitespace-nowrap marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-6 text-sm text-slate-500 font-medium">
              <span className="w-1 h-1 rounded-full bg-violet-400/60 shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Feed */}
      <section className="max-w-5xl mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">Latest Posts</h2>
            <p className="text-sm text-slate-500 mt-0.5">
              {posts?.length ?? 0} {posts?.length === 1 ? 'post' : 'posts'} published
            </p>
          </div>
        </div>

        {!posts || posts.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-white/5 bg-white/[0.02]">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center">
              <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <p className="text-slate-400 font-medium">No posts yet</p>
            <p className="text-slate-500 text-sm mt-1">Be the first to share something</p>
            <Link
              href="/signup"
              className="inline-flex mt-5 px-5 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 transition-all"
            >
              Start writing
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {posts.map((post) => {
              const author = Array.isArray(post.profiles)
                ? post.profiles[0]
                : post.profiles
              const excerpt = extractPlainText(post.content as Record<string, unknown>).slice(0, 150)
              return (
                <PostCard
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={excerpt}
                  authorUsername={author?.username ?? 'unknown'}
                  createdAt={post.created_at}
                />
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}
