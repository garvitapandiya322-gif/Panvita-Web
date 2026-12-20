'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { RotateCcw } from 'lucide-react'

interface Props {
  brands: string[]
}

const CATEGORIES = [
  { value: '', label: 'All Types' },
  { value: 'scooter', label: 'Scooters' },
  { value: 'motorcycle', label: 'Motorcycles' },
  { value: 'moped', label: 'Mopeds' },
]

const BUDGETS = [
  { value: '', label: 'Any Budget' },
  { value: '100000', label: 'Under ₹1 Lakh' },
  { value: '130000', label: 'Under ₹1.3 Lakh' },
  { value: '150000', label: 'Under ₹1.5 Lakh' },
  { value: '200000', label: 'Under ₹2 Lakh' },
]

const MIN_RANGES = [
  { value: '', label: 'Any Range' },
  { value: '95', label: '95+ km real' },
  { value: '110', label: '110+ km real' },
  { value: '125', label: '125+ km real' },
]

const SORTS = [
  { value: 'featured', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'range-desc', label: 'Real Range: High to Low' },
  { value: 'rating-desc', label: 'Owner Rating' },
]

export default function VehicleFilters({ brands }: Props) {
  const router = useRouter()
  const params = useSearchParams()

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    router.push(qs ? `/vehicles?${qs}` : '/vehicles')
  }

  const hasFilters = Boolean(
    params.get('category') ||
      params.get('brand') ||
      params.get('maxPrice') ||
      params.get('minRange') ||
      params.get('sort')
  )

  return (
    <search aria-label="Filter electric vehicles" className="mb-6">
      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
        <div>
          <label htmlFor="filter-category" className="visually-hidden">
            Vehicle category
          </label>
          <select
            id="filter-category"
            value={params.get('category') ?? ''}
            onChange={(e) => update('category', e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-primary)]"
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-brand" className="visually-hidden">
            Brand
          </label>
          <select
            id="filter-brand"
            value={params.get('brand') ?? ''}
            onChange={(e) => update('brand', e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-primary)]"
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-budget" className="visually-hidden">
            Maximum ex-showroom price
          </label>
          <select
            id="filter-budget"
            value={params.get('maxPrice') ?? ''}
            onChange={(e) => update('maxPrice', e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-primary)]"
          >
            {BUDGETS.map((b) => (
              <option key={b.value} value={b.value}>
                {b.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="filter-range" className="visually-hidden">
            Minimum real-world range
          </label>
          <select
            id="filter-range"
            value={params.get('minRange') ?? ''}
            onChange={(e) => update('minRange', e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-primary)]"
          >
            {MIN_RANGES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2 sm:ml-auto">
          <label htmlFor="filter-sort" className="visually-hidden">
            Sort order
          </label>
          <select
            id="filter-sort"
            value={params.get('sort') ?? 'featured'}
            onChange={(e) => update('sort', e.target.value === 'featured' ? '' : e.target.value)}
            className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-primary)]"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <button
            type="button"
            onClick={() => router.push('/vehicles')}
            className="col-span-2 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[var(--color-border)] px-3 text-xs font-semibold text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] active:scale-95 sm:col-span-1"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
        )}
      </div>
    </search>
  )
}
