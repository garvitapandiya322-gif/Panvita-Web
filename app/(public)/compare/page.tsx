import type { Metadata } from 'next'
import Link from 'next/link'
import { getVehicles, getVehiclesForCompare } from '@/lib/data/vehicles'
import { buildBreadcrumbJsonLd, POPULAR_COMPARISONS } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import VerdictCard from '@/components/compare/VerdictCard'
import CompareTable from '@/components/compare/CompareTable'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Compare Electric Scooters & Bikes Side-by-Side (2026)',
  description:
    'Compare up to 3 electric two-wheelers in India by real-world range, charging speed, battery warranty, and on-road price with instant winner badges.',
  alternates: { canonical: '/compare' },
}

interface Props {
  searchParams: Promise<{ v?: string }>
}

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams
  const requestedSlugs = (params.v ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3)

  const defaultSlugs = requestedSlugs.length >= 2 ? requestedSlugs : ['ola-s1-pro', 'ather-450x-gen4']

  const [selected, allVehicles] = await Promise.all([
    getVehiclesForCompare(requestedSlugs.length > 0 ? requestedSlugs : defaultSlugs),
    getVehicles({ status: 'available' }),
  ])

  const activeSlugs = selected.map((v) => v.slug)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Compare EVs', url: '/compare' },
        ])}
      />

      <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
        Compare Electric Two-Wheelers
      </h1>
      <p className="mt-1 mb-6 text-sm text-[var(--color-text-secondary)]">
        Pick up to 3 EVs (2 on mobile). Highlight differences and see real-world winners.
      </p>

      {/* Popular comparison shortcuts */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[var(--color-text-secondary)]">Popular:</span>
        {POPULAR_COMPARISONS.map((pair) => (
          <Link
            key={pair.label}
            href={`/compare?v=${pair.slugs.join(',')}`}
            className="min-h-9 inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)]"
          >
            {pair.label}
          </Link>
        ))}
      </div>

      {/* Interactive model selector */}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Select EVs to compare">
        {allVehicles.map((v) => {
          const isSelected = activeSlugs.includes(v.slug)
          const nextSlugs = isSelected
            ? activeSlugs.filter((s) => s !== v.slug)
            : activeSlugs.length < 3
              ? [...activeSlugs, v.slug]
              : [...activeSlugs.slice(1), v.slug]

          return (
            <Link
              key={v.slug}
              href={nextSlugs.length > 0 ? `/compare?v=${nextSlugs.join(',')}` : '/compare'}
              aria-pressed={isSelected}
              className={`inline-flex min-h-11 items-center rounded-xl border px-3.5 text-xs font-semibold active:scale-95 transition-all ${
                isSelected
                  ? 'border-transparent bg-[var(--color-accent-primary)] text-white'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {isSelected ? '✓ ' : '+ '}
              {v.brand} {v.name}
            </Link>
          )
        })}
      </div>

      {selected.length >= 2 ? (
        <>
          <VerdictCard vehicles={selected} />
          <CompareTable vehicles={selected} />
        </>
      ) : (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            Select at least 2 EVs above to unlock the side-by-side comparison and verdict.
          </p>
        </div>
      )}
    </div>
  )
}
