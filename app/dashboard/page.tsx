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
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold" style={{ color: 'var(--dark-navy)' }}>
          Dashboard
        </h1>
        <Link
          href="/dashboard/posts/new"
          className="px-4 py-2 rounded text-sm font-semibold text-white"
          style={{ backgroundColor: 'var(--purple-secondary)' }}
        >
          New Post
        </Link>
      </div>

      {!posts || posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="mb-4" style={{ color: 'var(--gray-text)' }}>
            You have no posts yet.
          </p>
          <Link
            href="/dashboard/posts/new"
            className="text-sm font-medium hover:underline"
            style={{ color: 'var(--blue-primary)' }}
          >
            Write your first post
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex items-center justify-between"
            >
              <div className="min-w-0">
                <p
                  className="font-medium truncate"
                  style={{ color: 'var(--dark-navy)' }}
                >
                  {post.title}
                </p>
                <span
                  className="text-xs mt-1 inline-block px-2 py-0.5 rounded-full font-medium"
                  style={{
                    backgroundColor: post.published ? '#dcfce7' : '#f3f4f6',
                    color: post.published ? '#166534' : 'var(--gray-text)',
                  }}
                >
                  {post.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="flex items-center gap-3 ml-4 shrink-0">
                <Link
                  href={`/dashboard/posts/${post.id}/edit`}
                  className="text-sm hover:underline"
                  style={{ color: 'var(--blue-primary)' }}
                >
                  Edit
                </Link>
                <DeletePostButton id={post.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
