import Link from 'next/link'

interface PostCardProps {
  title: string
  slug: string
  excerpt: string
  authorUsername: string
  createdAt: string
}

export default function PostCard({
  title,
  slug,
  excerpt,
  authorUsername,
  createdAt,
}: PostCardProps) {
  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <Link href={`/posts/${slug}`} className="block group">
      <article
        className="bg-white border border-gray-200 rounded-lg p-6 transition-shadow hover:shadow-md"
        style={{ borderLeft: '4px solid var(--accent-yellow)' }}
      >
        <h2
          className="text-xl font-semibold mb-2 group-hover:underline"
          style={{ color: 'var(--dark-navy)' }}
        >
          {title}
        </h2>
        {excerpt && (
          <p className="text-sm mb-4 line-clamp-3" style={{ color: 'var(--gray-text)' }}>
            {excerpt}
          </p>
        )}
        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--gray-text)' }}>
          <Link
            href={`/authors/${authorUsername}`}
            className="font-medium hover:underline"
            style={{ color: 'var(--blue-primary)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {authorUsername}
          </Link>
          <span>·</span>
          <time>{date}</time>
        </div>
      </article>
    </Link>
  )
}
