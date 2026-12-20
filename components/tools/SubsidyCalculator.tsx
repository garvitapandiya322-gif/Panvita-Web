'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, CheckCircle2, ExternalLink } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { calculateSubsidy } from '@/lib/calculators'
import type { SubsidyDTO, VehicleDTO } from '@/types/dto'

interface Props {
  vehicles: VehicleDTO[]
  subsidies: SubsidyDTO[]
  initialSlug?: string
  initialState?: string
}

export default function SubsidyCalculator({
  vehicles,
  subsidies,
  initialSlug,
  initialState,
}: Props) {
  const [vehicleSlug, setVehicleSlug] = useState(
    initialSlug && vehicles.some((v) => v.slug === initialSlug)
      ? initialSlug
      : vehicles[0]?.slug ?? ''
  )
  const [stateCode, setStateCode] = useState(
    initialState && subsidies.some((s) => s.state === initialState.toUpperCase())
      ? initialState.toUpperCase()
      : subsidies[0]?.state ?? 'DL'
  )

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.slug === vehicleSlug) ?? vehicles[0],
    [vehicles, vehicleSlug]
  )
  const selectedSubsidy = useMemo(
    () => subsidies.find((s) => s.state === stateCode) ?? null,
    [subsidies, stateCode]
  )

  const result = useMemo(() => {
    if (!selectedVehicle) return null
    return calculateSubsidy(selectedVehicle, stateCode, selectedSubsidy)
  }, [selectedVehicle, stateCode, selectedSubsidy])

  if (!result || !selectedVehicle) return null

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 space-y-4 shadow-sm">
        <div>
          <label htmlFor="subsidy-vehicle" className="mb-1.5 block text-sm font-semibold text-[var(--color-text-secondary)]">
            Electric Vehicle
          </label>
          <select
            id="subsidy-vehicle"
            value={vehicleSlug}
            onChange={(e) => setVehicleSlug(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3.5 text-base font-medium text-[var(--color-text-primary)]"
          >
            {vehicles.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.brand} {v.name} ({formatINR(v.price.exShowroom)} ex-showroom)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="subsidy-state" className="mb-1.5 block text-sm font-semibold text-[var(--color-text-secondary)]">
            Registration State
          </label>
          <select
            id="subsidy-state"
            value={stateCode}
            onChange={(e) => setStateCode(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3.5 text-base font-medium text-[var(--color-text-primary)]"
          >
            {subsidies.map((s) => (
              <option key={s.state} value={s.state}>
                {s.stateName} ({s.state})
              </option>
            ))}
          </select>
        </div>
      </div>

      <section
        aria-live="polite"
        className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
          Estimated effective price for {result.vehicleName} in {result.stateName}
        </p>
        <p className="mt-2 text-4xl font-extrabold text-[var(--color-accent-primary)]">
          {formatINR(result.finalPrice)}
        </p>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          after {formatINR(result.totalSubsidy)} total incentives
        </p>

        {result.ineligibilityReason ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
            <span>{result.ineligibilityReason}</span>
          </div>
        ) : (
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-900">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>
              Eligible in {result.stateName}. {result.conditions ?? 'Road tax & registration concessions apply.'}
            </span>
          </div>
        )}

        <dl className="mt-5 space-y-2.5 border-t border-[var(--color-border)] pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-[var(--color-text-secondary)]">Standard On-Road Price</dt>
            <dd className="text-[var(--color-text-primary)]">{formatINR(result.onRoadPrice)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--color-text-secondary)]">{result.centralSchemeName}</dt>
            <dd className="font-semibold text-emerald-700">− {formatINR(result.centralIncentive)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[var(--color-text-secondary)]">{result.stateName} State Incentive</dt>
            <dd className="font-semibold text-emerald-700">− {formatINR(result.stateSubsidy)}</dd>
          </div>
          <div className="flex justify-between border-t border-[var(--color-border)] pt-2.5 text-base font-bold">
            <dt className="text-[var(--color-text-primary)]">Effective Price</dt>
            <dd className="text-[var(--color-accent-primary)]">{formatINR(result.finalPrice)}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {result.sourceUrl && (
            <a
              href={result.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent-primary)] hover:underline"
            >
              Official {result.stateName} portal <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
          <Link
            href={`/vehicles/${selectedVehicle.slug}`}
            className="inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-xs font-bold text-white active:scale-95"
          >
            View {selectedVehicle.name} →
          </Link>
        </div>
      </section>
    </div>
  )
}
