import Link from 'next/link'
import { ArrowRight, Calculator, CheckCircle2, GitCompare, MapPin, ShieldCheck } from 'lucide-react'
import { getFeaturedVehicles, getVehiclesForCompare } from '@/lib/data/vehicles'
import { getLatestPosts } from '@/lib/data/blog'
import { formatINR } from '@/lib/utils'
import { calculateCostPerKm, getEffectiveRealRange } from '@/lib/calculators'
import {
  buildItemListJsonLd,
  buildWebsiteJsonLd,
  POPULAR_COMPARISONS,
  SUPPORTED_CITIES,
} from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import HeroFinder from '@/components/home/HeroFinder'
import VehicleVisual from '@/components/vehicle/VehicleVisual'
import VehicleCard from '@/components/vehicle/VehicleCard'
import BlogCard from '@/components/blog/BlogCard'

export const revalidate = 3600

const QUICK_TABS = [
  { label: 'Under ₹1 Lakh', href: '/vehicles?maxPrice=100000' },
  { label: 'Best Real Range (110+ km)', href: '/vehicles?minRange=110&sort=range-desc' },
  { label: 'Electric Bikes', href: '/vehicles?category=motorcycle' },
  { label: 'Lowest Price First', href: '/vehicles?sort=price-asc' },
  { label: 'Top Owner Rated', href: '/vehicles?sort=rating-desc' },
]

const TOOLS = [
  {
    href: '/tools/tco',
    icon: Calculator,
    label: 'Petrol vs. EV TCO Calculator',
    desc: 'Monthly fuel + servicing savings & exact break-even months.',
  },
  {
    href: '/tools/subsidy',
    icon: ShieldCheck,
    label: 'State EV Subsidy Checker',
    desc: 'Verify PM E-DRIVE incentives, state caps & road-tax waivers.',
  },
  {
    href: '/compare?v=ola-s1-pro,ather-450x-gen4',
    icon: GitCompare,
    label: 'Side-by-Side Comparison',
    desc: 'Highlight spec differences & see clear winner badges.',
  },
]

export default async function HomePage() {
  const [featured, faceOff, posts] = await Promise.all([
    getFeaturedVehicles(4),
    getVehiclesForCompare(['ola-s1-pro', 'ather-450x-gen4']),
    getLatestPosts(3),
  ])

  const [evLeft, evRight] = faceOff

  return (
    <>
      <JsonLd data={[buildWebsiteJsonLd(), buildItemListJsonLd('Featured Electric Two-Wheelers in India', featured)]} />

      {/* Split Showroom Hero (BikeWale / BikeDekho inspired) */}
      <section className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-12 lg:items-center lg:py-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <CheckCircle2 size={13} aria-hidden="true" />
              <span>Verified Real-World Range · Updated 2026</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-text-primary)] md:text-5xl md:leading-[1.1]">
              Find the Right Electric Two-Wheeler
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
              Compare verified real-world range against brochure claims, check state subsidies, and calculate 5-year petrol savings before visiting a showroom.
            </p>

            <HeroFinder />
          </div>

          {/* Right: Live Flagship Head-to-Head Widget */}
          {evLeft && evRight && (
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-primary)] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent-primary)]">
                      Most Compared in India
                    </p>
                    <h2 className="text-base font-bold text-[var(--color-text-primary)]">
                      {evLeft.brand} {evLeft.name} vs {evRight.brand} {evRight.name}
                    </h2>
                  </div>
                  <Link
                    href={`/compare?v=${evLeft.slug},${evRight.slug}`}
                    className="text-xs font-bold text-[var(--color-accent-primary)] hover:underline"
                  >
                    Full table →
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[evLeft, evRight].map((v, idx) => (
                    <Link
                      key={v.slug}
                      href={`/vehicles/${v.slug}`}
                      className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-white p-3 transition-shadow hover:shadow-md"
                    >
                      <VehicleVisual
                        src={v.images.thumbnail}
                        alt={`${v.brand} ${v.name}`}
                        category={v.category}
                        brand={v.brand}
                        model={v.name}
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 45vw, 260px"
                        className="aspect-[16/10] rounded-lg"
                      />
                      <p className="mt-2.5 text-[11px] font-semibold text-[var(--color-text-secondary)]">
                        {v.brand}
                      </p>
                      <p className="text-sm font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)]">
                        {v.name}
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[var(--color-text-primary)]">
                        {formatINR(v.price.onRoad)}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--color-text-secondary)]">
                        <span>{getEffectiveRealRange(v)} km real</span>
                        <span className="font-semibold text-emerald-700">
                          ₹{calculateCostPerKm(v).toFixed(2)}/km
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-white px-4 py-2.5">
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    <strong className="text-[var(--color-text-primary)]">Verdict:</strong>{' '}
                    S1 Pro leads on range; 450X leads on build &amp; fast charging.
                  </span>
                  <Link
                    href={`/compare?v=${evLeft.slug},${evRight.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[var(--color-accent-primary)] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Compare <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Browse by What Matters (Competitor Quick Tabs) */}
      <section className="mx-auto max-w-6xl px-4 pt-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
            Browse:
          </span>
          {QUICK_TABS.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href}
              className="inline-flex min-h-10 items-center rounded-full border border-[var(--color-border)] bg-white px-4 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)] hover:text-[var(--color-accent-primary)] active:scale-95 transition-all"
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-[var(--color-text-primary)] md:text-2xl">
              Popular Electric Scooters in India (2026)
            </h2>
            <p className="mt-1 text-xs text-[var(--color-text-secondary)] md:text-sm">
              Estimated on-road pricing, verified real-world range, and running cost per km.
            </p>
          </div>
          <Link
            href="/vehicles"
            className="shrink-0 text-sm font-bold text-[var(--color-accent-primary)] hover:underline"
          >
            View all 10 EVs →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((v, idx) => (
            <VehicleCard key={v.slug} vehicle={v} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* Popular Comparisons Strip */}
      <section className="mx-auto max-w-6xl px-4 py-4">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-[var(--color-text-primary)] md:text-xl">
              Popular EV Comparisons
            </h2>
            <Link href="/compare" className="text-xs font-bold text-[var(--color-accent-primary)] hover:underline">
              Custom Compare →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {POPULAR_COMPARISONS.map((pair) => (
              <Link
                key={pair.label}
                href={`/compare?v=${pair.slugs.join(',')}`}
                className="flex min-h-12 items-center justify-between rounded-xl border border-[var(--color-border)] bg-slate-50 px-4 py-3 text-xs font-bold text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)] hover:bg-teal-50/40 active:scale-95 transition-all"
              >
                <span>{pair.label}</span>
                <ArrowRight size={14} className="text-[var(--color-accent-primary)]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Decision Tools */}
      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-5 text-xl font-extrabold text-[var(--color-text-primary)] md:text-2xl">
          EV Ownership &amp; Subsidy Tools
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOOLS.map(({ href, icon: Icon, label, desc }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-start gap-4 rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-[var(--color-accent-primary)] active:scale-[0.98] transition-all"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-[var(--color-accent-primary)]">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-[var(--color-text-primary)]">{label}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* City EV Guides */}
      <section className="mx-auto max-w-6xl px-4 py-6">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6">
          <h2 className="text-lg font-extrabold text-[var(--color-text-primary)] md:text-xl">
            Check EV Prices &amp; Subsidies in Your City
          </h2>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Local electricity tariffs and state EV road-tax waivers change your real break-even speed.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SUPPORTED_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/city/${city.slug}`}
                className="flex min-h-11 items-center justify-between rounded-xl border border-[var(--color-border)] bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-accent-primary)] hover:bg-white active:scale-95"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-[var(--color-accent-primary)]" aria-hidden="true" />
                  {city.name}
                </span>
                <span className="text-[11px] font-medium text-[var(--color-text-secondary)]">
                  ₹{city.electricityRate}/u
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Guides */}
      {posts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8 pb-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[var(--color-text-primary)] md:text-2xl">
                Buyer Guides &amp; Real-World Tests
              </h2>
              <p className="mt-1 text-xs text-[var(--color-text-secondary)] md:text-sm">
                Head-to-head reviews, apartment charging solutions, and 2026 policy updates.
              </p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-sm font-bold text-[var(--color-accent-primary)] hover:underline"
            >
              All guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
