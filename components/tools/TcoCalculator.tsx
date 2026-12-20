'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { formatINR } from '@/lib/utils'
import {
  calculateTco,
  DEFAULT_ELECTRICITY_TARIFF,
  DEFAULT_PETROL_PRICE_PER_LITER,
} from '@/lib/calculators'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicles: VehicleDTO[]
  initialSlug?: string
  initialKm?: number
}

export default function TcoCalculator({ vehicles, initialSlug, initialKm }: Props) {
  const [vehicleSlug, setVehicleSlug] = useState(
    initialSlug && vehicles.some((v) => v.slug === initialSlug)
      ? initialSlug
      : vehicles[0]?.slug ?? ''
  )
  const [kmPerDay, setKmPerDay] = useState(initialKm && initialKm > 0 ? initialKm : 25)
  const [years, setYears] = useState(5)
  const [electricityTariff, setElectricityTariff] = useState(DEFAULT_ELECTRICITY_TARIFF)
  const [petrolPrice, setPetrolPrice] = useState(DEFAULT_PETROL_PRICE_PER_LITER)

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.slug === vehicleSlug) ?? vehicles[0],
    [vehicles, vehicleSlug]
  )

  const result = useMemo(() => {
    if (!selectedVehicle) return null
    return calculateTco({
      vehicle: selectedVehicle,
      kmPerDay,
      years,
      electricityTariff,
      petrolPrice,
    })
  }, [selectedVehicle, kmPerDay, years, electricityTariff, petrolPrice])

  if (!result || !selectedVehicle) return null

  const maxBar = Math.max(result.fiveYearEvTotal, result.fiveYearPetrolTotal, 1)
  const evPct = Math.round((result.fiveYearEvTotal / maxBar) * 100)
  const petrolPct = Math.round((result.fiveYearPetrolTotal / maxBar) * 100)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 space-y-5 shadow-sm">
        <div>
          <label htmlFor="tco-vehicle" className="mb-1.5 block text-sm font-semibold text-[var(--color-text-secondary)]">
            Select Electric Two-Wheeler
          </label>
          <select
            id="tco-vehicle"
            value={vehicleSlug}
            onChange={(e) => setVehicleSlug(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3.5 text-base font-medium text-[var(--color-text-primary)]"
          >
            {vehicles.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.brand} {v.name} ({formatINR(v.price.onRoad)})
              </option>
            ))}
          </select>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-sm">
            <label htmlFor="tco-km" className="text-[var(--color-text-secondary)]">
              Daily commute
            </label>
            <span className="font-bold text-[var(--color-accent-primary)]">{kmPerDay} km/day</span>
          </div>
          <input
            id="tco-km"
            type="range"
            min={5}
            max={100}
            step={5}
            value={kmPerDay}
            onChange={(e) => setKmPerDay(Number(e.target.value))}
            className="w-full accent-[var(--color-accent-primary)]"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between text-sm">
            <label htmlFor="tco-years" className="text-[var(--color-text-secondary)]">
              Ownership period
            </label>
            <span className="font-bold text-[var(--color-accent-primary)]">{years} years</span>
          </div>
          <input
            id="tco-years"
            type="range"
            min={1}
            max={8}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-[var(--color-accent-primary)]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <label htmlFor="tco-tariff" className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]">
              Electricity (₹/kWh)
            </label>
            <input
              id="tco-tariff"
              type="number"
              min={3}
              max={18}
              step={0.5}
              value={electricityTariff}
              onChange={(e) => setElectricityTariff(Number(e.target.value) || 8)}
              className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3 text-base text-[var(--color-text-primary)]"
            />
          </div>
          <div>
            <label htmlFor="tco-petrol" className="mb-1 block text-xs font-medium text-[var(--color-text-secondary)]">
              Petrol (₹/Litre)
            </label>
            <input
              id="tco-petrol"
              type="number"
              min={80}
              max={130}
              step={1}
              value={petrolPrice}
              onChange={(e) => setPetrolPrice(Number(e.target.value) || 103)}
              className="min-h-11 w-full rounded-xl border border-[var(--color-border)] bg-slate-50 px-3 text-base text-[var(--color-text-primary)]"
            />
          </div>
        </div>
      </div>

      {/* Big result card first (mobile-first rule) */}
      <section
        aria-live="polite"
        className="rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <p className="text-xs font-semibold text-[var(--color-text-secondary)]">
          {result.vehicleName} · {result.kmPerMonth} km/month · Real range {result.realWorldRange} km
        </p>
        <p className="mt-2 text-4xl font-extrabold text-[var(--color-accent-primary)] md:text-5xl">
          {result.totalNetSavings >= 0 ? formatINR(result.totalNetSavings) : `−${formatINR(Math.abs(result.totalNetSavings))}`}
        </p>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          net {years}-year total savings vs. a ₹1.02L petrol scooter (fuel + service included)
        </p>

        {/* Visual bar comparison */}
        <div className="mt-6 space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-semibold text-[var(--color-text-primary)]">
                {result.vehicleName} ({years}-yr total)
              </span>
              <span className="font-bold text-[var(--color-accent-primary)]">
                {formatINR(result.fiveYearEvTotal)}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[var(--color-accent-primary)]"
                style={{ width: `${evPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-semibold text-[var(--color-text-secondary)]">
                125cc Petrol Scooter ({years}-yr total)
              </span>
              <span className="font-bold text-[var(--color-text-secondary)]">
                {formatINR(result.fiveYearPetrolTotal)}
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[var(--color-accent-highlight)]"
                style={{ width: `${petrolPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl border border-[var(--color-border)] bg-slate-50 p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">EV monthly fuel</p>
            <p className="mt-1 text-lg font-bold text-[var(--color-text-primary)]">
              {formatINR(result.monthlyRunningEv)}
            </p>
            <p className="text-[11px] text-[var(--color-text-secondary)]">
              ₹{result.costPerKmEv.toFixed(2)}/km (incl. 12% charge loss)
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-slate-50 p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">Petrol monthly fuel</p>
            <p className="mt-1 text-lg font-bold text-[var(--color-text-primary)]">
              {formatINR(result.monthlyRunningPetrol)}
            </p>
            <p className="text-[11px] text-[var(--color-text-secondary)]">
              ₹{result.costPerKmPetrol.toFixed(2)}/km (@45 km/L)
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs text-emerald-800">Monthly savings</p>
            <p className="mt-1 text-lg font-bold text-emerald-800">
              {formatINR(result.monthlySavings)}/mo
            </p>
            <p className="text-[11px] text-emerald-700">
              Fuel + ₹{result.monthlyMaintenanceSavings}/mo service
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-slate-50 p-4">
            <p className="text-xs text-[var(--color-text-secondary)]">Price-premium payback</p>
            <p className="mt-1 text-lg font-bold text-[var(--color-text-primary)]">
              {result.paybackMonths ? `${result.paybackMonths} months` : 'N/A'}
            </p>
            <p className="text-[11px] text-[var(--color-text-secondary)]">
              {result.pricePremiumOverPetrol === 0
                ? 'Cheaper upfront than petrol!'
                : `Recovers ${formatINR(result.pricePremiumOverPetrol)} gap`}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href={`/vehicles/${selectedVehicle.slug}`}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[var(--color-accent-highlight)] px-4 text-sm font-bold text-white active:scale-95"
          >
            View {selectedVehicle.name} →
          </Link>
          <Link
            href={`/tools/subsidy?vehicle=${selectedVehicle.slug}`}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-slate-50 px-4 text-xs font-semibold text-[var(--color-text-primary)] active:scale-95"
          >
            Check State Subsidy
          </Link>
        </div>
      </section>
    </div>
  )
}
