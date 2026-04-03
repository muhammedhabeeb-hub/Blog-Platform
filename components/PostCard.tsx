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
      <article className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-6 transition-all duration-300 hover:border-sky-500/30 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-sky-500/5">
        {/* Accent bar */}
        <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl bg-gradient-to-b from-sky-400 via-violet-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Glow on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_left,_rgba(56,189,248,0.06)_0%,_transparent_60%)] pointer-events-none" />

        <div className="relative">
          <h2 className="text-lg font-semibold text-white mb-2 group-hover:text-sky-300 transition-colors duration-200 line-clamp-2 leading-snug">
            {title}
          </h2>

          {excerpt && (
            <p className="text-sm text-slate-400 mb-4 line-clamp-2 leading-relaxed">
              {excerpt}
            </p>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Link
              href={`/authors/${authorUsername}`}
              className="font-medium text-slate-400 hover:text-sky-400 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              @{authorUsername}
            </Link>
            <span className="text-slate-600">·</span>
            <time className="tabular-nums">{date}</time>
            <span className="ml-auto flex items-center gap-1 text-slate-600 group-hover:text-sky-500 transition-colors">
              <svg className="w-3.5 h-3.5 translate-x-0 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
