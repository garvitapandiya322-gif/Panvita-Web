import { BatteryCharging, Clock, Gauge, IndianRupee, Shield } from 'lucide-react'
import { formatChargeTime, formatINRShort } from '@/lib/utils'
import { calculateCostPerKm, getEffectiveRealRange } from '@/lib/calculators'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicle: VehicleDTO
}

export default function SpecStrip({ vehicle }: Props) {
  const realRange = getEffectiveRealRange(vehicle)
  const costPerKm = calculateCostPerKm(vehicle)

  const items = [
    {
      icon: Gauge,
      label: 'Real Range',
      value: `${realRange} km`,
      sub: `${vehicle.specs.range.claimed} km IDC`,
    },
    {
      icon: Clock,
      label: 'Home Charge',
      value: formatChargeTime(vehicle.specs.charging.homeTime),
      sub: vehicle.specs.charging.fastChargeSupported ? 'Fast charge ready' : 'Standard AC',
    },
    {
      icon: IndianRupee,
      label: 'On-Road',
      value: formatINRShort(vehicle.price.onRoad),
      sub: `${formatINRShort(vehicle.price.exShowroom)} ex-showroom`,
    },
    {
      icon: BatteryCharging,
      label: 'Running Cost',
      value: `₹${costPerKm.toFixed(2)}/km`,
      sub: 'vs ~₹2.29 petrol',
    },
    {
      icon: Shield,
      label: 'Warranty',
      value: `${vehicle.specs.battery.warrantyYears} yrs`,
      sub: vehicle.specs.battery.removable ? 'Removable pack' : 'Fixed battery',
    },
  ]

  return (
    <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
      {items.map(({ icon: Icon, label, value, sub }) => (
        <div
          key={label}
          className="min-w-[138px] shrink-0 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3.5 md:min-w-0"
        >
          <div className="flex items-center gap-1.5 text-xs text-[var(--color-text-secondary)]">
            <Icon size={14} className="text-[var(--color-accent-primary)]" aria-hidden="true" />
            <span>{label}</span>
          </div>
          <p className="mt-1.5 text-lg font-bold text-[var(--color-text-primary)]">{value}</p>
          <p className="text-[11px] text-[var(--color-text-secondary)]">{sub}</p>
        </div>
      ))}
    </div>
  )
}
