'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { formatChargeTime, formatINR, formatPower } from '@/lib/utils'
import { calculateCostPerKm, getEffectiveRealRange } from '@/lib/calculators'
import WinnerBadge from '@/components/compare/WinnerBadge'
import VehicleVisual from '@/components/vehicle/VehicleVisual'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicles: VehicleDTO[]
}

interface CompareRow {
  category: 'Price & Value' | 'Range & Battery' | 'Charging' | 'Motor' | 'Performance & Features'
  label: string
  values: Array<string | number>
  displayValues: string[]
  higherIsBetter?: boolean
  lowerIsBetter?: boolean
  badge?: string
}

function getWinnerIdx(row: CompareRow): number {
  const nums = row.values.map((v) => (typeof v === 'number' ? v : null))
  if (nums.some((n) => n === null)) return -1
  const valid = nums as number[]
  const allEqual = valid.every((n) => n === valid[0])
  if (allEqual) return -1
  if (row.higherIsBetter) return valid.indexOf(Math.max(...valid))
  if (row.lowerIsBetter) return valid.indexOf(Math.min(...valid))
  return -1
}

export default function CompareTable({ vehicles }: Props) {
  const [differencesOnly, setDifferencesOnly] = useState(false)

  if (vehicles.length < 2) return null

  const rows: CompareRow[] = [
    {
      category: 'Price & Value',
      label: 'On-Road Price',
      values: vehicles.map((v) => v.price.onRoad),
      displayValues: vehicles.map((v) => formatINR(v.price.onRoad)),
      lowerIsBetter: true,
      badge: 'Best Value',
    },
    {
      category: 'Price & Value',
      label: 'Ex-Showroom Price',
      values: vehicles.map((v) => v.price.exShowroom),
      displayValues: vehicles.map((v) => formatINR(v.price.exShowroom)),
      lowerIsBetter: true,
    },
    {
      category: 'Price & Value',
      label: 'Running Cost',
      values: vehicles.map((v) => calculateCostPerKm(v)),
      displayValues: vehicles.map((v) => `₹${calculateCostPerKm(v).toFixed(2)}/km`),
      lowerIsBetter: true,
    },
    {
      category: 'Range & Battery',
      label: 'Real-World Range',
      values: vehicles.map((v) => getEffectiveRealRange(v)),
      displayValues: vehicles.map((v) => `${getEffectiveRealRange(v)} km`),
      higherIsBetter: true,
      badge: 'Best Range',
    },
    {
      category: 'Range & Battery',
      label: 'Claimed Range (IDC)',
      values: vehicles.map((v) => v.specs.range.claimed),
      displayValues: vehicles.map((v) => `${v.specs.range.claimed} km`),
      higherIsBetter: true,
    },
    {
      category: 'Range & Battery',
      label: 'Battery Pack',
      values: vehicles.map((v) => v.specs.battery.capacity),
      displayValues: vehicles.map((v) => `${v.specs.battery.capacity} kWh (${v.specs.battery.type})`),
      higherIsBetter: true,
    },
    {
      category: 'Range & Battery',
      label: 'Removable Battery',
      values: vehicles.map((v) => (v.specs.battery.removable ? 'Yes' : 'No')),
      displayValues: vehicles.map((v) => (v.specs.battery.removable ? 'Yes (Indoor charge)' : 'Fixed')),
    },
    {
      category: 'Range & Battery',
      label: 'Battery Warranty',
      values: vehicles.map((v) => v.specs.battery.warrantyYears),
      displayValues: vehicles.map((v) => `${v.specs.battery.warrantyYears} years`),
      higherIsBetter: true,
    },
    {
      category: 'Charging',
      label: 'Home Charge Time',
      values: vehicles.map((v) => v.specs.charging.homeTime),
      displayValues: vehicles.map((v) => formatChargeTime(v.specs.charging.homeTime)),
      lowerIsBetter: true,
      badge: 'Fastest Charge',
    },
    {
      category: 'Charging',
      label: 'Fast Charging',
      values: vehicles.map((v) => (v.specs.charging.fastChargeSupported ? 'Yes' : 'No')),
      displayValues: vehicles.map((v) =>
        v.specs.charging.fastChargeSupported
          ? `Yes (${v.specs.charging.portType})`
          : 'Not supported'
      ),
    },
    {
      category: 'Motor',
      label: 'Peak Motor Power',
      values: vehicles.map((v) => v.specs.motor.peakPower ?? v.specs.motor.power),
      displayValues: vehicles.map((v) => formatPower(v.specs.motor.peakPower ?? v.specs.motor.power)),
      higherIsBetter: true,
    },
    {
      category: 'Motor',
      label: 'Motor Torque',
      values: vehicles.map((v) => v.specs.motor.torque),
      displayValues: vehicles.map((v) => `${v.specs.motor.torque} Nm`),
      higherIsBetter: true,
    },
    {
      category: 'Performance & Features',
      label: 'Top Speed',
      values: vehicles.map((v) => v.specs.performance.topSpeed),
      displayValues: vehicles.map((v) => `${v.specs.performance.topSpeed} km/h`),
      higherIsBetter: true,
    },
    {
      category: 'Performance & Features',
      label: 'Underseat Boot Space',
      values: vehicles.map((v) => v.specs.dimensions.bootSpace ?? 0),
      displayValues: vehicles.map((v) =>
        typeof v.specs.dimensions.bootSpace === 'number' && v.specs.dimensions.bootSpace > 0
          ? `${v.specs.dimensions.bootSpace} L`
          : '—'
      ),
      higherIsBetter: true,
    },
    {
      category: 'Performance & Features',
      label: 'Owner Rating',
      values: vehicles.map((v) => v.ratings.overall ?? 0),
      displayValues: vehicles.map((v) =>
        v.ratings.overall ? `${v.ratings.overall.toFixed(1)} / 5 (${v.ratings.reviewCount})` : '—'
      ),
      higherIsBetter: true,
    },
  ]

  const filteredRows = differencesOnly
    ? rows.filter((r) => new Set(r.displayValues).size > 1)
    : rows

  const categories = [...new Set(filteredRows.map((r) => r.category))]
  const mobileVehicles = vehicles.slice(0, 2)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-white px-3.5 text-sm font-semibold text-[var(--color-text-primary)]">
          <input
            type="checkbox"
            checked={differencesOnly}
            onChange={(e) => setDifferencesOnly(e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent-primary)]"
          />
          <span>Hide common specs (Show differences only)</span>
        </label>

        {vehicles.length > 2 && (
          <p className="text-xs text-[var(--color-text-secondary)] md:hidden">
            Showing first 2 EVs on mobile · view on desktop for 3-way compare
          </p>
        )}
      </div>

      {/* Desktop accessible sticky comparison table */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="compare-table-caption"
        className="hidden overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] md:block"
      >
        <table className="w-full border-separate border-spacing-0 text-sm">
          <caption id="compare-table-caption" className="visually-hidden">
            Side-by-side electric vehicle specification comparison
          </caption>
          <thead>
            <tr className="bg-slate-50">
              <th
                scope="col"
                className="sticky left-0 z-20 w-52 border-b border-r border-[var(--color-border)] bg-slate-50 p-4 text-left text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)]"
              >
                Specification
              </th>
              {vehicles.map((v) => (
                <th
                  key={v.slug}
                  scope="col"
                  className="min-w-[200px] border-b border-[var(--color-border)] bg-white p-4 text-left align-top"
                >
                  <Link href={`/vehicles/${v.slug}`} className="group block">
                    <VehicleVisual
                      src={v.images.thumbnail}
                      alt={`${v.brand} ${v.name}`}
                      category={v.category}
                      accentHex={v.images.colors[0]?.hex}
                      brand={v.brand}
                      model={v.name}
                      className="mb-3 aspect-[16/10] rounded-xl border border-[var(--color-border)]"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                      {v.brand}
                    </span>
                    <div className="text-base font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)]">
                      {v.name}
                    </div>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, idx) => {
              const bestIdx = getWinnerIdx(row)
              const stripe = idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/75'
              return (
                <tr key={row.label} className={stripe}>
                  <th
                    scope="row"
                    className="sticky left-0 z-10 border-b border-r border-[var(--color-border)] bg-white px-4 py-3 text-left font-semibold text-[var(--color-text-secondary)]"
                  >
                    {row.label}
                  </th>
                  {row.displayValues.map((val, colIdx) => {
                    const isWinner = colIdx === bestIdx
                    return (
                      <td
                        key={`${row.label}-${vehicles[colIdx].slug}`}
                        className={`border-b border-[var(--color-border)] px-4 py-3 ${
                          isWinner
                            ? 'font-bold text-[var(--color-accent-primary)]'
                            : 'text-[var(--color-text-primary)]'
                        }`}
                      >
                        <span>{val}</span>
                        {isWinner && row.badge && <WinnerBadge label={row.badge} />}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile 2-vehicle collapsible comparison (375px optimized) */}
      <div className="space-y-3 md:hidden">
        <div className="grid grid-cols-2 gap-2">
          {mobileVehicles.map((v) => (
            <Link
              key={v.slug}
              href={`/vehicles/${v.slug}`}
              className="rounded-xl border border-[var(--color-border)] bg-white p-3"
            >
              <p className="text-[11px] font-semibold text-[var(--color-text-secondary)]">{v.brand}</p>
              <p className="text-sm font-bold text-[var(--color-text-primary)]">{v.name}</p>
              <p className="mt-1 text-xs font-bold text-[var(--color-accent-primary)]">
                {formatINR(v.price.onRoad)}
              </p>
            </Link>
          ))}
        </div>

        {categories.map((cat, idx) => {
          const catRows = filteredRows.filter((r) => r.category === cat)
          return (
            <details
              key={cat}
              open={idx === 0}
              className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"
            >
              <summary className="flex min-h-12 cursor-pointer items-center justify-between px-4 py-3 text-sm font-bold text-[var(--color-text-primary)]">
                <span className="inline-flex items-center gap-2">
                  <ChevronDown
                    size={16}
                    className="-rotate-90 transition-transform duration-200 group-open:rotate-0 text-[var(--color-accent-primary)]"
                    aria-hidden="true"
                  />
                  {cat}
                </span>
                <span className="text-xs font-normal text-[var(--color-text-secondary)]">
                  {catRows.length} rows
                </span>
              </summary>

              <div className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                {catRows.map((row) => {
                  const subRow: CompareRow = {
                    ...row,
                    values: row.values.slice(0, 2),
                    displayValues: row.displayValues.slice(0, 2),
                  }
                  const bestIdx = getWinnerIdx(subRow)
                  return (
                    <div key={row.label} className="p-3 text-xs">
                      <p className="mb-1.5 font-semibold text-[var(--color-text-secondary)]">
                        {row.label}
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {subRow.displayValues.map((val, colIdx) => (
                          <div
                            key={colIdx}
                            className={`rounded-lg border border-[var(--color-border)] bg-slate-50 px-2.5 py-2 ${
                              colIdx === bestIdx
                                ? 'font-bold text-[var(--color-accent-primary)]'
                                : 'text-[var(--color-text-primary)]'
                            }`}
                          >
                            {val}
                            {colIdx === bestIdx && row.badge && (
                              <div className="mt-1">
                                <WinnerBadge label={row.badge} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </details>
          )
        })}
      </div>
    </div>
  )
}
