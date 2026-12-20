import { Suspense } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getAvailableBrands, getVehicles, type VehicleFilters as VehicleFilterInput } from '@/lib/data/vehicles'
import { buildBreadcrumbJsonLd, buildItemListJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import VehicleCard from '@/components/vehicle/VehicleCard'
import VehicleFilters from '@/components/vehicle/VehicleFilters'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Best Electric Scooters & Bikes in India (2026)',
  description:
    'Browse and filter electric scooters and motorcycles in India by budget, verified real-world range, brand, and removable battery support.',
  alternates: { canonical: '/vehicles' },
}

interface Props {
  searchParams: Promise<{
    brand?: string
    category?: string
    maxPrice?: string
    minRange?: string
    sort?: string
  }>
}

export default async function VehiclesPage({ searchParams }: Props) {
  const params = await searchParams
  const [vehicles, brands] = await Promise.all([
    getVehicles({
      brand: params.brand,
      category: params.category,
      maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
      minRange: params.minRange ? Number(params.minRange) : undefined,
      sort: params.sort as VehicleFilterInput['sort'] | undefined,
    }),
    getAvailableBrands(),
  ])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Electric Vehicles', url: '/vehicles' },
          ]),
          buildItemListJsonLd('Electric Two-Wheelers in India', vehicles),
        ]}
      />

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
            Electric Two-Wheelers in India
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            {vehicles.length} electric two-wheelers · Verified real-world range &amp; on-road pricing
          </p>
        </div>

        <Link
          href="/tools/wizard"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-xs font-bold text-white active:scale-95"
        >
          Not sure? Use Find My EV →
        </Link>
      </div>

      <Suspense>
        <VehicleFilters brands={brands} />
      </Suspense>

      {vehicles.length === 0 ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-12 text-center">
          <p className="text-base font-semibold text-[var(--color-text-primary)]">
            No vehicles match those exact filters.
          </p>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Try raising your budget or clearing one filter.
          </p>
          <Link
            href="/vehicles"
            className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-primary)] px-5 text-sm font-bold text-white"
          >
            Show All EVs
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {vehicles.map((v, idx) => (
            <VehicleCard key={v.slug} vehicle={v} priority={idx < 2} />
          ))}
        </div>
      )}
    </div>
  )
}
