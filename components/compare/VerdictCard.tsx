import Link from 'next/link'
import { Award } from 'lucide-react'
import { formatChargeTime, formatINR } from '@/lib/utils'
import { calculateCostPerKm, getEffectiveRealRange } from '@/lib/calculators'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicles: VehicleDTO[]
}

export default function VerdictCard({ vehicles }: Props) {
  if (vehicles.length < 2) return null

  const cheapest = vehicles.reduce((a, b) => (a.price.onRoad < b.price.onRoad ? a : b))
  const bestRange = vehicles.reduce((a, b) =>
    getEffectiveRealRange(a) > getEffectiveRealRange(b) ? a : b
  )
  const fastestCharge = vehicles.reduce((a, b) =>
    a.specs.charging.homeTime < b.specs.charging.homeTime ? a : b
  )
  const topRated = vehicles.reduce((a, b) =>
    (a.ratings.overall ?? 0) >= (b.ratings.overall ?? 0) ? a : b
  )

  return (
    <section
      aria-labelledby="compare-verdict-heading"
      className="mb-6 rounded-xl border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent-primary)] bg-[var(--color-bg-secondary)] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-accent-primary)]">
        <Award size={15} aria-hidden="true" />
        <h2 id="compare-verdict-heading">EVPedia Decision Verdict</h2>
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        Choose{' '}
        <Link href={`/vehicles/${cheapest.slug}`} className="font-bold text-[var(--color-accent-primary)] underline-offset-2 hover:underline">
          {cheapest.brand} {cheapest.name}
        </Link>{' '}
        for the lowest on-road cost ({formatINR(cheapest.price.onRoad)}, ₹
        {calculateCostPerKm(cheapest).toFixed(2)}/km). Pick{' '}
        <Link href={`/vehicles/${bestRange.slug}`} className="font-bold text-[var(--color-accent-primary)] underline-offset-2 hover:underline">
          {bestRange.brand} {bestRange.name}
        </Link>{' '}
        for maximum verified real-world range ({getEffectiveRealRange(bestRange)} km).{' '}
        {fastestCharge.slug !== bestRange.slug && (
          <>
            <strong className="text-[var(--color-text-primary)]">
              {fastestCharge.brand} {fastestCharge.name}
            </strong>{' '}
            recharges fastest at home ({formatChargeTime(fastestCharge.specs.charging.homeTime)}).{' '}
          </>
        )}
        Overall owner satisfaction favors{' '}
        <strong className="text-[var(--color-text-primary)]">
          {topRated.brand} {topRated.name}
        </strong>{' '}
        ({(topRated.ratings.overall ?? 4.2).toFixed(1)}★).
      </p>
    </section>
  )
}
