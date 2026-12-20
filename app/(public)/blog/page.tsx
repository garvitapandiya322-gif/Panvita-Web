import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts } from '@/lib/data/blog'
import { buildBreadcrumbJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import BlogCard from '@/components/blog/BlogCard'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'EV Guides, Comparisons & Policy Updates (2026)',
  description:
    'In-depth electric scooter comparisons, apartment charging guides, and Indian state EV subsidy explainers.',
  alternates: { canonical: '/blog' },
}

const CATEGORIES = [
  { value: '', label: 'All' },
  { value: 'comparison', label: 'Comparisons' },
  { value: 'guide', label: 'Buyer Guides' },
  { value: 'policy', label: 'Subsidies & Policy' },
]

interface Props {
  searchParams: Promise<{ category?: string }>
}

export default async function BlogPage({ searchParams }: Props) {
  const params = await searchParams
  const posts = await getPosts(params.category)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/blog' },
        ])}
      />

      <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
        EVPedia Buyer Guides
      </h1>
      <p className="mt-1 mb-6 text-sm text-[var(--color-text-secondary)]">
        Data-backed comparisons, charging playbooks, and subsidy breakdowns for Indian EV buyers.
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = (params.category ?? '') === c.value
          return (
            <Link
              key={c.label}
              href={c.value ? `/blog?category=${c.value}` : '/blog'}
              className={`inline-flex min-h-11 items-center rounded-xl border px-4 text-xs font-semibold active:scale-95 ${
                active
                  ? 'border-transparent bg-[var(--color-accent-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {c.label}
            </Link>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
