import { createClient } from '@/lib/supabase/server'
import PostCard from '@/components/PostCard'
import { extractPlainText } from '@/lib/tiptap/renderHTML'

export default async function FeedPage() {
  const supabase = await createClient()

  const { data: posts } = await supabase
    .from('posts')
    .select('id, title, slug, content, created_at, profiles(username)')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8" style={{ color: 'var(--dark-navy)' }}>
        Latest Posts
      </h1>
      {!posts || posts.length === 0 ? (
        <p style={{ color: 'var(--gray-text)' }}>No posts yet.</p>
      ) : (
        <div className="space-y-4">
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
    </div>
  )
}
