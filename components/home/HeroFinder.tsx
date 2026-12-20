'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Compass } from 'lucide-react'

const BUDGET_OPTIONS = [
  { value: '100000', label: 'Under ₹1L' },
  { value: '130000', label: 'Under ₹1.3L' },
  { value: '150000', label: 'Under ₹1.5L' },
  { value: '200000', label: 'Any Budget' },
]

const RANGE_OPTIONS = [
  { value: '', label: 'Any daily ride' },
  { value: '95', label: 'Up to 35 km/day (95+ km range)' },
  { value: '110', label: '35–50 km/day (110+ km range)' },
  { value: '125', label: '50+ km/day (125+ km range)' },
]

export default function HeroFinder() {
  const router = useRouter()
  const [maxPrice, setMaxPrice] = useState('150000')
  const [minRange, setMinRange] = useState('110')
  const [category, setCategory] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const qs = new URLSearchParams()
    if (maxPrice) qs.set('maxPrice', maxPrice)
    if (minRange) qs.set('minRange', minRange)
    if (category) qs.set('category', category)
    router.push(`/vehicles?${qs.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5 shadow-[0_4px_16px_rgba(15,23,42,0.06)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
          Quick EV Finder
        </h2>
        <span className="text-xs font-medium text-[var(--color-accent-primary)]">
          Filter by budget &amp; range
        </span>
      </div>

      <fieldset className="mb-3.5">
        <legend className="mb-2 text-xs font-semibold text-[var(--color-text-secondary)]">
          Your ex-showroom budget
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BUDGET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMaxPrice(opt.value)}
              className={`min-h-10 rounded-lg border px-2 text-xs font-semibold transition-colors active:scale-95 ${
                maxPrice === opt.value
                  ? 'border-[var(--color-accent-primary)] bg-teal-50 text-[var(--color-accent-primary)]'
                  : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:bg-slate-50'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="hero-range-select" className="mb-1 block text-xs font-semibold text-[var(--color-text-secondary)]">
            Daily riding need
          </label>
          <select
            id="hero-range-select"
            value={minRange}
            onChange={(e) => setMinRange(e.target.value)}
            className="min-h-11 w-full rounded-lg border border-[var(--color-border)] bg-slate-50 px-3 text-xs font-medium text-[var(--color-text-primary)]"
          >
            {RANGE_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="hero-type-select" className="mb-1 block text-xs font-semibold text-[var(--color-text-secondary)]">
            Body style
          </label>
          <select
            id="hero-type-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-11 w-full rounded-lg border border-[var(--color-border)] bg-slate-50 px-3 text-xs font-medium text-[var(--color-text-primary)]"
          >
            <option value="">All EVs (Scooters &amp; Bikes)</option>
            <option value="scooter">Electric Scooters</option>
            <option value="motorcycle">Electric Motorcycles</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="submit"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-highlight)] px-5 text-sm font-bold text-white shadow-sm hover:opacity-95 active:scale-95 transition-all"
        >
          <span>Show Matching EVs</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => router.push('/tools/wizard')}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-accent-primary)] bg-white px-4 text-xs font-bold text-[var(--color-accent-primary)] hover:bg-teal-50 active:scale-95 transition-all"
        >
          <Compass size={15} aria-hidden="true" />
          <span>30s Match Wizard</span>
        </button>
      </div>
    </form>
  )
}
