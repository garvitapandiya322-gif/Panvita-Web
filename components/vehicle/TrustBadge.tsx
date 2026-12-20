import { ShieldCheck } from 'lucide-react'
import { getConfidenceTier } from '@/lib/utils'

interface Props {
  reviewCount: number
  updatedAt?: string
}

export default function TrustBadge({ reviewCount, updatedAt }: Props) {
  const tier = getConfidenceTier(reviewCount)
  const badgeStyle =
    tier === 'High'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : tier === 'Medium'
        ? 'border-teal-200 bg-teal-50 text-teal-800'
        : 'border-amber-200 bg-amber-50 text-amber-800'

  const formattedDate = updatedAt
    ? new Date(updatedAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
    : 'Apr 2026'

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-secondary)]">
      <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-semibold ${badgeStyle}`}>
        <ShieldCheck size={12} aria-hidden="true" />
        {tier} confidence
      </span>
      <span>
        Based on {reviewCount > 0 ? `${reviewCount} owner logs` : 'verified specs'} · Updated {formattedDate}
      </span>
    </div>
  )
}
