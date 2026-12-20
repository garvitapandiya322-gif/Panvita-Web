import Link from 'next/link'
import { Star, Zap } from 'lucide-react'
import { formatINR } from '@/lib/utils'
import { calculateCostPerKm, getEffectiveRealRange } from '@/lib/calculators'
import VehicleVisual from '@/components/vehicle/VehicleVisual'
import RangeBar from '@/components/vehicle/RangeBar'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicle: VehicleDTO
  priority?: boolean
}

export default function VehicleCard({ vehicle: v, priority = false }: Props) {
  const realRange = getEffectiveRealRange(v)
  const costPerKm = calculateCostPerKm(v)
  const badgeLabel = v.tags[0]?.replace(/-/g, ' ')

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[0_1px_3px_rgba(15,23,42,0.05)] transition-all hover:border-slate-300 hover:shadow-md">
      <Link href={`/vehicles/${v.slug}`} className="group block">
        <div className="relative border-b border-[var(--color-border)]">
          <VehicleVisual
            src={v.images.thumbnail}
            alt={`${v.brand} ${v.name}`}
            category={v.category}
            accentHex={v.images.colors[0]?.hex}
            brand={v.brand}
            model={v.name}
            priority={priority}
            className="aspect-[16/10]"
          />
          {badgeLabel && (
            <span className="absolute top-2.5 left-2.5 rounded-md bg-slate-900/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {badgeLabel}
            </span>
          )}
          {v.specs.battery.removable && badgeLabel !== 'removable battery' && (
            <span className="absolute top-2.5 right-2.5 rounded-md border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
              Removable Battery
            </span>
          )}
        </div>

        <div className="p-4 pb-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-secondary)]">
                {v.brand}
              </p>
              <h3 className="text-base font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors">
                {v.name}
              </h3>
            </div>
            {v.ratings.overall && (
              <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-xs font-bold text-amber-800">
                <Star size={11} className="fill-amber-500 text-amber-500" aria-hidden="true" />
                {v.ratings.overall.toFixed(1)}
              </span>
            )}
          </div>

          <div className="mt-2.5 flex items-baseline justify-between">
            <div>
              <span className="text-lg font-extrabold text-[var(--color-text-primary)]">
                {formatINR(v.price.onRoad)}
              </span>
              <span className="ml-1 text-[11px] text-[var(--color-text-secondary)]">on-road</span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Zap size={12} aria-hidden="true" />₹{costPerKm.toFixed(2)}/km
            </span>
          </div>

          <div className="mt-3">
            <RangeBar claimed={v.specs.range.claimed} realWorld={realRange} />
          </div>
        </div>
      </Link>

      <div className="mt-auto grid grid-cols-2 gap-2 p-4 pt-2">
        <Link
          href={`/vehicles/${v.slug}`}
          className="flex min-h-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-slate-50 px-3 text-xs font-semibold text-[var(--color-text-primary)] hover:bg-slate-100 active:scale-95 transition-all"
        >
          Check On-Road
        </Link>
        <Link
          href={`/compare?v=${v.slug}`}
          className="flex min-h-10 items-center justify-center rounded-lg border border-[var(--color-accent-primary)] px-3 text-xs font-semibold text-[var(--color-accent-primary)] hover:bg-[var(--color-accent-primary)] hover:text-white active:scale-95 transition-all"
        >
          + Compare
        </Link>
      </div>
    </article>
  )
}
