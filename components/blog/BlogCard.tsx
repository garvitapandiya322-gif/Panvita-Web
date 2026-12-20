import Link from 'next/link'
import { Clock } from 'lucide-react'
import type { BlogDTO } from '@/types/dto'

interface Props {
  post: BlogDTO
}

export default function BlogCard({ post }: Props) {
  return (
    <article className="flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5 transition-colors hover:border-[var(--color-accent-primary)]/60">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="rounded-full bg-[var(--color-bg-primary)] px-2.5 py-0.5 font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
          {post.category}
        </span>
        <span className="inline-flex items-center gap-1 text-[var(--color-text-secondary)]">
          <Clock size={12} aria-hidden="true" />
          {post.readTime} min read
        </span>
      </div>

      <h3 className="mt-3 text-base font-bold leading-snug text-[var(--color-text-primary)]">
        <Link href={`/blog/${post.slug}`} className="hover:text-[var(--color-accent-primary)]">
          {post.title}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {post.excerpt}
      </p>

      <div className="mt-auto pt-4 flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
        <span>{post.author.name}</span>
        <Link
          href={`/blog/${post.slug}`}
          className="font-semibold text-[var(--color-accent-primary)] hover:underline"
        >
          Read guide →
        </Link>
      </div>
    </article>
  )
}
