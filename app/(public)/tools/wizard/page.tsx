import type { Metadata } from 'next'
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import WizardForm from '@/components/tools/WizardForm'

export const metadata: Metadata = {
  title: 'Find My EV — Personalized Electric Scooter & Bike Wizard',
  description:
    'Answer 4 quick questions about your daily commute, budget, city, and home parking to get your top 3 matched EVs with fit scores.',
  alternates: { canonical: '/tools/wizard' },
}

const FAQS = [
  {
    question: 'How does the EVPedia Fit Score work?',
    answer:
      'It weights real-world range comfort (targeting at least 2x your daily commute), budget alignment, home/apartment charging feasibility, and verified owner satisfaction.',
  },
  {
    question: 'What if my apartment does not have a charging plug in the parking lot?',
    answer:
      'Selecting "Apartment without dedicated plug" boosts EVs with removable indoor-chargeable batteries (like Vida V2 Pro and Revolt RV400) or public fast-charging networks.',
  },
]

export default function WizardPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: 'Home', url: '/' },
            { name: 'Find My EV Wizard', url: '/tools/wizard' },
          ]),
          buildFaqJsonLd(FAQS),
        ]}
      />

      <div className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold text-[var(--color-text-primary)] md:text-4xl">
          Find Your Ideal EV in 30 Seconds
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          4 quick questions → top 3 tailored matches with real-world range and monthly cost.
        </p>
      </div>

      <WizardForm />
    </div>
  )
}
