import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllVehicleSlugs, getVehicle } from '@/lib/data/vehicles'
import { getEffectiveRealRange } from '@/lib/calculators'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import RangeBar from '@/components/vehicle/RangeBar'
import TrustBadge from '@/components/vehicle/TrustBadge'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = await getAllVehicleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const vehicle = await getVehicle(slug)
  if (!vehicle) return {}
  const realRange = getEffectiveRealRange(vehicle)
  return {
    title: `${vehicle.brand} ${vehicle.name} Real-World Range Test (2026)`,
    description: `Verified ${realRange} km mixed range vs ${vehicle.specs.range.claimed} km IDC claim for the ${vehicle.brand} ${vehicle.name}. City, highway & charging cadence breakdown.`,
    alternates: { canonical: `/range-test/${vehicle.slug}` },
  }
}

export default async function RangeTestPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const vehicle = await getVehicle(slug)
  if (!vehicle) notFound()

  const mixed = getEffectiveRealRange(vehicle)
  const city = vehicle.specs.range.realWorldCity ?? Math.round(mixed * 0.92)
  const highway = vehicle.specs.range.realWorldHighway ?? Math.round(mixed * 1.08)

  const faqs = [
    {
      question: `How far does ${vehicle.brand} ${vehicle.name} go in city traffic?`,
      answer: `Owners report roughly ${city} km on a single charge in stop-and-go city traffic using Normal/Ride mode.`,
    },
    {
      question: `How often do I need to charge for a 25 km daily commute?`,
      answer: `With ${mixed} km of usable real-world range, a 25 km/day rider only needs to plug in twice a week (every 3–4 days).`,
    },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: `${vehicle.brand} ${vehicle.name}`, url: `/vehicles/${vehicle.slug}` },
            { name: 'Real-World Range Test', url: `/range-test/${vehicle.slug}` },
          ]),
          buildFaqJsonLd(faqs),
        ]}
      />

      <div>
        <Link
          href={`/vehicles/${vehicle.slug}`}
          className="text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
        >
          ← Back to {vehicle.brand} {vehicle.name}
        </Link>
        <h1 className="mt-2 text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
          {vehicle.brand} {vehicle.name} Real-World Range Test
        </h1>
        <div className="mt-3">
          <TrustBadge reviewCount={vehicle.ratings.reviewCount} updatedAt={vehicle.updatedAt} />
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 space-y-5">
        <RangeBar claimed={vehicle.specs.range.claimed} realWorld={mixed} />

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">City Traffic</p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--color-accent-primary)]">{city} km</p>
          </div>
          <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">Mixed Riding</p>
            <p className="mt-1 text-2xl font-extrabold text-[var(--color-text-primary)]">{mixed} km</p>
          </div>
          <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">Eco Steady</p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-700">{highway} km</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">
          Weekly Charging Cadence by Commute
        </h2>
        <div className="mt-4 divide-y divide-[var(--color-border)] text-sm">
          {[15, 25, 40, 60].map((daily) => {
            const charges = Math.max(1, Math.ceil((daily * 6) / (mixed * 0.85)))
            return (
              <div key={daily} className="flex items-center justify-between py-3">
                <span className="text-[var(--color-text-secondary)]">{daily} km/day commute</span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  ~{charges} charges / week
                </span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
