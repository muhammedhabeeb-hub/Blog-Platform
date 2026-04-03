import Link from 'next/link'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import DeletePostButton from '@/components/DeletePostButton'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, published, created_at')
    .eq('author_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-[#0a0a0f] px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {posts?.length ?? 0} {posts?.length === 1 ? 'post' : 'posts'} total
            </p>
          </div>
          <Link
            href="/dashboard/posts/new"
            className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 transition-all shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:-translate-y-0.5"
          >
            + New Post
          </Link>
        </div>

        {!posts || posts.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-white/5 bg-white/[0.02]">
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center">
              <svg className="w-6 h-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </div>
            <p className="text-slate-400 font-medium">No posts yet</p>
            <p className="text-slate-500 text-sm mt-1 mb-5">Write something great</p>
            <Link
              href="/dashboard/posts/new"
              className="inline-flex px-5 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 transition-all"
            >
              Write your first post
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {posts.map((post) => {
              const date = new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
              return (
                <div
                  key={post.id}
                  className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-5 py-4 hover:border-white/10 hover:bg-white/[0.05] transition-all"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-white truncate group-hover:text-sky-300 transition-colors">
                      {post.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          post.published
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-white/5 text-slate-500 border border-white/10'
                        }`}
                      >
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                      <span className="text-xs text-slate-600">{date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4 shrink-0">
                    <Link
                      href={`/dashboard/posts/${post.id}/edit`}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/8 transition-all border border-transparent hover:border-white/10"
                    >
                      Edit
                    </Link>
                    <DeletePostButton id={post.id} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
