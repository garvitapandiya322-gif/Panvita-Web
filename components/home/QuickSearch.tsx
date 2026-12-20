'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { formatINRShort } from '@/lib/utils'
import { getEffectiveRealRange } from '@/lib/calculators'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  compact?: boolean
}

export default function QuickSearch({ compact = false }: Props) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<VehicleDTO[]>([])
  const [loading, setLoading] = useState(false)

  async function handleChange(value: string) {
    setQuery(value)
    const trimmed = value.trim()
    if (trimmed.length < 2) {
      setResults([])
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/vehicles/search?q=${encodeURIComponent(trimmed)}`)
      const data = await res.json()
      setResults(Array.isArray(data.vehicles) ? data.vehicles : [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const inputId = compact ? 'header-ev-search' : 'hero-ev-search'

  return (
    <search
      aria-label="Search electric vehicles"
      className={compact ? 'relative w-full text-left' : 'relative mx-auto mt-5 max-w-md text-left'}
    >
      <label htmlFor={inputId} className="visually-hidden">
        Search electric scooters or motorcycles
      </label>
      <div className="relative flex items-center">
        <Search
          size={compact ? 16 : 18}
          className="pointer-events-none absolute left-3.5 text-[var(--color-text-secondary)]"
          aria-hidden="true"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={compact ? 'Search Ola, Ather, Chetak…' : 'Search Ola S1 Pro, Ather, Vida, under 1 lakh…'}
          autoCorrect="off"
          spellCheck={false}
          className={`w-full border border-[var(--color-border)] bg-[var(--color-bg-primary)] pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] ${
            compact ? 'min-h-10 rounded-xl pl-9' : 'min-h-12 rounded-xl pl-10 bg-white'
          }`}
        />
      </div>

      {query.trim().length >= 2 && (
        <div
          aria-live="polite"
          className="absolute inset-x-0 top-12 z-50 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-lg"
        >
          {loading ? (
            <p className="p-3.5 text-xs text-[var(--color-text-secondary)]">Searching EVs…</p>
          ) : results.length === 0 ? (
            <p className="p-3.5 text-xs text-[var(--color-text-secondary)]">
              No matching EVs. Try &ldquo;Ather&rdquo;, &ldquo;Ola&rdquo;, or &ldquo;Removable&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {results.slice(0, 5).map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/vehicles/${v.slug}`}
                    onClick={() => setQuery('')}
                    className="flex min-h-11 items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-50"
                  >
                    <span>
                      <strong className="text-[var(--color-text-primary)]">
                        {v.brand} {v.name}
                      </strong>
                      <span className="ml-2 text-xs text-[var(--color-text-secondary)]">
                        {getEffectiveRealRange(v)} km real
                      </span>
                    </span>
                    <span className="font-bold text-[var(--color-accent-primary)]">
                      {formatINRShort(v.price.onRoad)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </search>
  )
}
