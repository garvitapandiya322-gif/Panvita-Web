import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Zap } from 'lucide-react'
import { getVehicles } from '@/lib/data/vehicles'
import { getSubsidy } from '@/lib/data/subsidies'
import { calculateSubsidy, calculateTco } from '@/lib/calculators'
import { formatINR } from '@/lib/utils'
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildItemListJsonLd,
  SUPPORTED_CITIES,
} from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import VehicleCard from '@/components/vehicle/VehicleCard'

export const revalidate = 3600

export async function generateStaticParams() {
  return SUPPORTED_CITIES.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>
}): Promise<Metadata> {
  const { city } = await params
  const cityMeta = SUPPORTED_CITIES.find((c) => c.slug === city.toLowerCase())
  const cityName = cityMeta?.name ?? city.charAt(0).toUpperCase() + city.slice(1)
  return {
    title: `Best Electric Scooters in ${cityName} (2026) — Price, Subsidy & Savings`,
    description: `Compare top electric scooters in ${cityName} with local electricity tariff savings, ${
      cityMeta?.stateName ?? 'state'
    } EV subsidies, and verified real-world range.`,
    alternates: { canonical: `/city/${city.toLowerCase()}` },
  }
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>
}) {
  const { city } = await params
  const cityMeta = SUPPORTED_CITIES.find((c) => c.slug === city.toLowerCase())
  const cityName = cityMeta?.name ?? city.charAt(0).toUpperCase() + city.slice(1)

  const [vehicles, stateSubsidy] = await Promise.all([
    getVehicles({ status: 'available' }),
    cityMeta ? getSubsidy(cityMeta.stateCode) : Promise.resolve(null),
  ])

  const sampleVehicle = vehicles[0]
  const localTco = sampleVehicle
    ? calculateTco({
        vehicle: sampleVehicle,
        kmPerDay: 25,
        years: 5,
        electricityTariff: cityMeta?.electricityRate,
        petrolPrice: cityMeta?.petrolPrice,
      })
    : null
  const sampleSub =
    sampleVehicle && cityMeta
      ? calculateSubsidy(sampleVehicle, cityMeta.stateCode, stateSubsidy)
      : null

  const faqs = [
    {
      question: `How much does it cost to charge an electric scooter in ${cityName}?`,
      answer: `At ~₹${cityMeta?.electricityRate ?? 8}/kWh domestic tariff in ${cityName}, a full 3.5–4 kWh charge costs under ₹32 and covers 100–135 km in real-world riding.`,
    },
    {
      question: `Are EV subsidies active in ${cityName} in 2026?`,
      answer:
        sampleSub && sampleSub.stateSubsidy > 0
          ? `${cityMeta?.stateName} offers up to ${formatINR(sampleSub.stateSubsidy)} in state incentives (plus PM E-DRIVE central support), subject to ex-showroom price caps.`
          : `Central PM E-DRIVE incentives and state road-tax/registration exemptions reduce on-road pricing in ${cityName}.`,
    },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: `${cityName} EVs`, url: `/city/${city.toLowerCase()}` },
          ]),
          buildItemListJsonLd(`Best Electric Scooters in ${cityName}`, vehicles),
          buildFaqJsonLd(faqs),
        ]}
      />

      <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
          <MapPin size={14} aria-hidden="true" />
          <span>{cityMeta?.stateName ?? 'India'} Local EV Guide</span>
        </div>

        <h1 className="mt-2 text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
          Best Electric Scooters in {cityName} (2026)
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--color-text-secondary)]">
          {cityMeta?.chargingHubsNote ??
            `Compare ${vehicles.length} electric two-wheelers available in ${cityName} by real-world range and monthly savings.`}
        </p>

        {localTco && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
              <p className="text-xs text-[var(--color-text-secondary)]">Local Electricity Rate</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-text-primary)]">
                ₹{cityMeta?.electricityRate ?? 8}/kWh
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
              <p className="text-xs text-[var(--color-text-secondary)]">Petrol Price in {cityName}</p>
              <p className="mt-1 text-lg font-bold text-[var(--color-accent-highlight)]">
                ₹{cityMeta?.petrolPrice ?? 103}/L
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-bg-primary)] p-4">
              <p className="text-xs text-[var(--color-text-secondary)]">Est. Monthly Savings (25 km/day)</p>
              <p className="mt-1 inline-flex items-center gap-1 text-lg font-bold text-emerald-700">
                <Zap size={16} aria-hidden="true" />
                {formatINR(localTco.monthlySavings)}/mo
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/tools/wizard"
            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-xs font-bold text-white"
          >
            Match EV for {cityName} →
          </Link>
          {cityMeta && (
            <Link
              href={`/tools/subsidy?state=${cityMeta.stateCode}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-[var(--color-border)] px-4 text-xs font-semibold text-[var(--color-text-primary)]"
            >
              Check {cityMeta.stateName} Subsidy
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vehicles.map((v, idx) => (
          <VehicleCard key={v.slug} vehicle={v} priority={idx < 2} />
        ))}
      </div>
    </div>
  )
}
