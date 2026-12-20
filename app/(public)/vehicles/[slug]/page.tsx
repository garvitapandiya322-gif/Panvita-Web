import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronDown, GitCompare, ShieldCheck, Star } from 'lucide-react'
import { getAllVehicleSlugs, getVehicle, getVehicles } from '@/lib/data/vehicles'
import { formatChargeTime, formatINR } from '@/lib/utils'
import { calculateCostPerKm, calculateTco, getEffectiveRealRange } from '@/lib/calculators'
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildProductJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import VehicleVisual from '@/components/vehicle/VehicleVisual'
import TrustBadge from '@/components/vehicle/TrustBadge'
import RangeBar from '@/components/vehicle/RangeBar'
import SpecStrip from '@/components/vehicle/SpecStrip'
import SpecTable from '@/components/vehicle/SpecTable'
import VehicleCard from '@/components/vehicle/VehicleCard'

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
    title: vehicle.seo.metaTitle ?? `${vehicle.brand} ${vehicle.name} Price, Real Range & Specs`,
    description:
      vehicle.seo.metaDescription ??
      `${vehicle.brand} ${vehicle.name}: ${realRange} km verified real-world range, ${formatINR(vehicle.price.onRoad)} on-road, and full ownership cost breakdown.`,
    keywords: vehicle.seo.keywords,
    alternates: { canonical: `/vehicles/${vehicle.slug}` },
  }
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const vehicle = await getVehicle(slug)
  if (!vehicle) notFound()

  const allVehicles = await getVehicles({ status: 'available' })
  const similar = allVehicles
    .filter((v) => v.slug !== vehicle.slug && v.category === vehicle.category)
    .slice(0, 3)

  const realRange = getEffectiveRealRange(vehicle)
  const costPerKm = calculateCostPerKm(vehicle)
  const tcoSample = calculateTco({ vehicle, kmPerDay: 25, years: 5 })
  const stateSubsidies = vehicle.subsidies.stateSubsidies ?? []

  const faqs = [
    {
      question: `What is the real-world range of the ${vehicle.brand} ${vehicle.name}?`,
      answer: `While the manufacturer claims ${vehicle.specs.range.claimed} km (IDC), owners average around ${realRange} km in mixed Indian city riding.`,
    },
    {
      question: `How much does it cost to charge and run the ${vehicle.brand} ${vehicle.name}?`,
      answer: `At ₹8/kWh domestic electricity, it costs roughly ₹${costPerKm.toFixed(2)} per km—saving about ${formatINR(tcoSample.monthlySavings)} per month compared to a petrol scooter at 25 km/day.`,
    },
    {
      question: `How long does the ${vehicle.brand} ${vehicle.name} take to charge at home?`,
      answer: `A 0–100% home charge takes ${formatChargeTime(vehicle.specs.charging.homeTime)}${
        vehicle.specs.charging.fastChargeSupported && vehicle.specs.charging.fastTime
          ? `, and fast charging takes about ${formatChargeTime(vehicle.specs.charging.fastTime)}`
          : ''
      }.`,
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Vehicles', url: '/vehicles' },
            { name: `${vehicle.brand} ${vehicle.name}`, url: `/vehicles/${vehicle.slug}` },
          ]),
          buildProductJsonLd(vehicle),
          buildFaqJsonLd(faqs),
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[var(--color-text-secondary)]">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:text-[var(--color-accent-primary)]">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/vehicles" className="hover:text-[var(--color-accent-primary)]">EVs</Link></li>
          <li aria-hidden="true">/</li>
          <li className="font-medium text-[var(--color-text-primary)]">
            {vehicle.brand} {vehicle.name}
          </li>
        </ol>
      </nav>

      {/* Hero visual + summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <VehicleVisual
            src={vehicle.images.thumbnail}
            alt={`${vehicle.brand} ${vehicle.name}`}
            category={vehicle.category}
            accentHex={vehicle.images.colors[0]?.hex}
            brand={vehicle.brand}
            model={vehicle.name}
            priority
            sizes="(max-width: 1024px) 100vw, 600px"
            className="aspect-[16/10] rounded-2xl border border-[var(--color-border)]"
          />

          {vehicle.images.colors.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-secondary)]">
              <span>Colors:</span>
              {vehicle.images.colors.map((c) => (
                <span
                  key={c.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-2.5 py-1"
                >
                  <span
                    className="h-3 w-3 rounded-full border border-slate-300"
                    style={{ backgroundColor: c.hex }}
                    aria-hidden="true"
                  />
                  {c.name}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
                {vehicle.brand} · {vehicle.year}
              </span>
              {vehicle.ratings.overall && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800">
                  <Star size={12} className="fill-amber-500 text-amber-500" aria-hidden="true" />
                  {vehicle.ratings.overall.toFixed(1)} ({vehicle.ratings.reviewCount})
                </span>
              )}
            </div>

            <h1 className="mt-1.5 text-2xl font-extrabold text-[var(--color-text-primary)] md:text-3xl">
              {vehicle.brand} {vehicle.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <p className="text-3xl font-extrabold text-[var(--color-accent-primary)]">
                {formatINR(vehicle.price.onRoad)}
              </p>
              <span className="text-xs text-[var(--color-text-secondary)]">
                est. on-road ({formatINR(vehicle.price.exShowroom)} ex-showroom)
              </span>
            </div>

            {vehicle.price.emi && (
              <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                EMI from ~{formatINR(vehicle.price.emi)}/month · Saves ~{formatINR(tcoSample.monthlySavings)}/month vs petrol
              </p>
            )}

            <div className="mt-4">
              <RangeBar claimed={vehicle.specs.range.claimed} realWorld={realRange} />
            </div>

            <div className="mt-4">
              <TrustBadge reviewCount={vehicle.ratings.reviewCount} updatedAt={vehicle.updatedAt} />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5">
            <Link
              href={`/compare?v=${vehicle.slug},${similar[0]?.slug ?? ''}`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-accent-primary)] px-3 text-xs font-bold text-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary)] hover:text-white active:scale-95 transition-all"
            >
              <GitCompare size={15} aria-hidden="true" />
              Compare
            </Link>
            <Link
              href={`/tools/tco?vehicle=${vehicle.slug}`}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--color-accent-highlight)] px-3 text-xs font-bold text-white active:scale-95 transition-transform"
            >
              Calculate 5-Yr TCO →
            </Link>
            <Link
              href={`/range-test/${vehicle.slug}`}
              className="col-span-2 inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] px-3 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)]"
            >
              Read Real-World Range Test ({realRange} km) →
            </Link>
          </div>
        </div>
      </div>

      {/* Key 5-Stat Spec Strip */}
      <section className="mt-8" aria-label="Key specifications">
        <SpecStrip vehicle={vehicle} />
      </section>

      {/* Expandable Full Specs */}
      <section className="mt-10" aria-labelledby="full-specs-heading">
        <h2 id="full-specs-heading" className="mb-4 text-xl font-bold text-[var(--color-text-primary)]">
          Full Specifications &amp; Features
        </h2>
        <SpecTable vehicle={vehicle} />
      </section>

      {/* State Subsidies */}
      <section className="mt-10" aria-labelledby="subsidy-heading">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 id="subsidy-heading" className="text-xl font-bold text-[var(--color-text-primary)]">
            Incentives &amp; State Subsidies
          </h2>
          <Link
            href={`/tools/subsidy?vehicle=${vehicle.slug}`}
            className="text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
          >
            Check your state →
          </Link>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
          <div className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="inline-flex items-center gap-2 text-[var(--color-text-secondary)]">
              <ShieldCheck size={16} className="text-emerald-600" aria-hidden="true" />
              PM E-DRIVE / Central Incentive
            </span>
            <span className="font-bold text-emerald-700">
              {formatINR(vehicle.subsidies.fameII ?? 0)}
            </span>
          </div>
          {stateSubsidies.map((s) => (
            <div
              key={s.state}
              className="flex items-center justify-between border-t border-[var(--color-border)] px-4 py-3 text-sm"
            >
              <div>
                <span className="font-medium text-[var(--color-text-primary)]">{s.state} State Benefit</span>
                {s.conditions && (
                  <p className="text-xs text-[var(--color-text-secondary)]">{s.conditions}</p>
                )}
              </div>
              <span className="font-bold text-[var(--color-accent-primary)]">{formatINR(s.amount)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion (SEO + Find-in-page searchable) */}
      <section className="mt-10" aria-labelledby="vehicle-faq-heading">
        <h2 id="vehicle-faq-heading" className="mb-4 text-xl font-bold text-[var(--color-text-primary)]">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2.5">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
            >
              <summary className="flex min-h-12 cursor-pointer items-center gap-2.5 px-4 py-3 text-sm font-semibold text-[var(--color-text-primary)]">
                <ChevronDown
                  size={16}
                  className="-rotate-90 shrink-0 text-[var(--color-accent-primary)] transition-transform group-open:rotate-0"
                  aria-hidden="true"
                />
                {faq.question}
              </summary>
              <p className="border-t border-[var(--color-border)] px-4 py-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Similar EVs */}
      {similar.length > 0 && (
        <section className="mt-12" aria-labelledby="similar-evs-heading">
          <h2 id="similar-evs-heading" className="mb-4 text-xl font-bold text-[var(--color-text-primary)]">
            Compare Alternatives
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <VehicleCard key={item.slug} vehicle={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
