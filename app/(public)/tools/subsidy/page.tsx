import type { Metadata } from 'next'
import { getVehicles } from '@/lib/data/vehicles'
import { getSubsidies } from '@/lib/data/subsidies'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import SubsidyCalculator from '@/components/tools/SubsidyCalculator'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'EV Subsidy Calculator India (2026) — PM E-DRIVE & State Incentives',
  description:
    'Check central PM E-DRIVE rebates, state EV subsidies, ex-showroom price caps, and road-tax exemptions across Indian states.',
  alternates: { canonical: '/tools/subsidy' },
}

interface Props {
  searchParams: Promise<{ vehicle?: string; state?: string }>
}

const FAQS = [
  {
    question: 'Are FAME-II subsidies still active in 2026?',
    answer:
      'FAME-II ended in March 2024 and was succeeded by PM E-DRIVE central incentives along with state-level EV registration and road-tax waivers.',
  },
  {
    question: 'Why do some EVs fail state subsidy eligibility?',
    answer:
      'States like Gujarat enforce strict ex-showroom price caps (e.g., ₹1.50 Lakh). Models priced above that cap only receive road-tax exemptions or central incentives.',
  },
]

export default async function SubsidyPage({ searchParams }: Props) {
  const params = await searchParams
  const [vehicles, subsidies] = await Promise.all([
    getVehicles({ status: 'available' }),
    getSubsidies(),
  ])

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Subsidy Checker', url: '/tools/subsidy' },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />

      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
          EV Subsidy &amp; Road-Tax Checker
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Verify price caps, policy validity, and effective on-road prices in your state.
        </p>
      </div>

      <SubsidyCalculator
        vehicles={vehicles}
        subsidies={subsidies}
        initialSlug={params.vehicle}
        initialState={params.state}
      />
    </div>
  )
}
