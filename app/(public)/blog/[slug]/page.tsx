import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllBlogSlugs, getPost } from '@/lib/data/blog'
import { getVehiclesForCompare } from '@/lib/data/vehicles'
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import PostBody from '@/components/blog/PostBody'
import type { VehicleDTO } from '@/types/dto'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.seo.metaTitle || post.title,
    description: post.seo.metaDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const mentionedSlugs = [
    ...new Set(
      [...post.content.matchAll(/\[vehicle:([a-z0-9-]+)\]/gi)].map((m) => m[1])
    ),
  ]
  const vehicles = mentionedSlugs.length
    ? await getVehiclesForCompare(mentionedSlugs)
    : []
  const vehicleMap: Record<string, VehicleDTO> = Object.fromEntries(
    vehicles.map((v) => [v.slug, v])
  )

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Guides', url: '/blog' },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
          buildArticleJsonLd(post),
        ]}
      />

      <Link
        href="/blog"
        className="text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
      >
        ← All EVPedia guides
      </Link>

      <header className="mt-4 border-b border-[var(--color-border)] pb-6">
        <div className="flex items-center gap-3 text-xs text-[var(--color-text-secondary)]">
          <span className="rounded-full bg-[var(--color-bg-secondary)] px-2.5 py-0.5 font-semibold uppercase text-[var(--color-accent-primary)]">
            {post.category}
          </span>
          <span>{post.readTime} min read</span>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </time>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-extrabold leading-tight text-[var(--color-text-primary)] md:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
          {post.excerpt}
        </p>
      </header>

      <div className="mt-8">
        <PostBody content={post.content} mentionedVehicles={vehicleMap} />
      </div>

      <footer className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
        <h2 className="text-base font-bold text-[var(--color-text-primary)]">
          Still deciding between models?
        </h2>
        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
          Run our 30-second EV Wizard to match your commute and apartment parking.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link
            href="/tools/wizard"
            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-xs font-bold text-white"
          >
            Find My EV →
          </Link>
          <Link
            href="/tools/tco"
            className="inline-flex min-h-11 items-center rounded-xl border border-[var(--color-border)] px-4 text-xs font-semibold text-[var(--color-text-primary)]"
          >
            Open TCO Calculator
          </Link>
        </div>
      </footer>
    </article>
  )
}
