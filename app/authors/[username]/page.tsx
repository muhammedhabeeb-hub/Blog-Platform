import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import PostCard from '@/components/PostCard'
import { extractPlainText } from '@/lib/tiptap/renderHTML'

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  const supabase = await createClient()

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, username, bio, avatar_url')
    .eq('username', username)
    .maybeSingle()

  if (!profile) notFound()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, content, created_at')
    .eq('author_id', profile.id)
    .eq('published', true)
    .order('created_at', { ascending: false })

  const initials = username.slice(0, 2).toUpperCase()

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center gap-4 mb-8">
        {profile.avatar_url ? (
          <img
            src={profile.avatar_url}
            alt={username}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold"
            style={{ backgroundColor: 'var(--blue-primary)' }}
          >
            {initials}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--dark-navy)' }}>
            {username}
          </h1>
          {profile.bio && (
            <p className="text-sm mt-1" style={{ color: 'var(--gray-text)' }}>
              {profile.bio}
            </p>
          )}
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-4" style={{ color: 'var(--dark-navy)' }}>
        Posts
      </h2>
      {!posts || posts.length === 0 ? (
        <p style={{ color: 'var(--gray-text)' }}>No published posts yet.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              title={post.title}
              slug={post.slug}
              excerpt={extractPlainText(post.content as Record<string, unknown>).slice(0, 150)}
              authorUsername={username}
              createdAt={post.created_at}
            />
          ))}
        </div>
      )}
    </div>
  )
}
