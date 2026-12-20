import type { Metadata } from 'next'
import { getVehicles } from '@/lib/data/vehicles'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import TcoCalculator from '@/components/tools/TcoCalculator'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'EV TCO & Savings Calculator India — Petrol vs Electric Cost',
  description:
    'Calculate exact monthly petrol vs. EV savings, maintenance reduction, and break-even payback months using real-world EV range and local electricity tariffs.',
  alternates: { canonical: '/tools/tco' },
}

interface Props {
  searchParams: Promise<{ vehicle?: string; km?: string }>
}

const FAQS = [
  {
    question: 'Does the TCO calculator use claimed or real-world EV range?',
    answer:
      'EVPedia calculates energy consumption per km from verified real-world range plus a 12% AC-to-DC charger efficiency loss so your electricity bill estimate matches reality.',
  },
  {
    question: 'How is break-even payback calculated?',
    answer:
      'Break-even compares the EV price premium over a comparable ₹1.02 Lakh 125cc petrol scooter against combined monthly fuel and servicing savings.',
  },
]

export default async function TcoPage({ searchParams }: Props) {
  const params = await searchParams
  const [vehicles] = await Promise.all([getVehicles({ status: 'available' })])

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'TCO Calculator', url: '/tools/tco' },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />

      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
          Petrol vs. EV Ownership Calculator
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          See your real monthly running cost, 5-year net savings, and break-even timeline.
        </p>
      </div>

      <TcoCalculator
        vehicles={vehicles}
        initialSlug={params.vehicle}
        initialKm={params.km ? Number(params.km) : undefined}
      />
    </div>
  )
}
