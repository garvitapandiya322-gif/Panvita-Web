import { ChevronDown } from 'lucide-react'
import { formatChargeTime, formatPower } from '@/lib/utils'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  vehicle: VehicleDTO
}

export default function SpecTable({ vehicle: v }: Props) {
  const sections: Array<{
    title: string
    defaultOpen?: boolean
    rows: Array<{ label: string; value: string }>
  }> = [
    {
      title: 'Battery & Range',
      defaultOpen: true,
      rows: [
        { label: 'Battery Capacity', value: `${v.specs.battery.capacity} kWh` },
        { label: 'Chemistry', value: v.specs.battery.type },
        { label: 'Removable Battery', value: v.specs.battery.removable ? 'Yes' : 'No' },
        { label: 'Battery Warranty', value: `${v.specs.battery.warrantyYears} years` },
        { label: 'Claimed Range (IDC)', value: `${v.specs.range.claimed} km` },
        { label: 'Real-World Range (Mixed)', value: v.specs.range.realWorld ? `${v.specs.range.realWorld} km` : 'Est. 72% of claimed' },
        { label: 'City / Highway Split', value: v.specs.range.realWorldCity && v.specs.range.realWorldHighway ? `${v.specs.range.realWorldCity} km / ${v.specs.range.realWorldHighway} km` : '—' },
      ],
    },
    {
      title: 'Charging & Port',
      defaultOpen: true,
      rows: [
        { label: 'Home Charge (0–100%)', value: formatChargeTime(v.specs.charging.homeTime) },
        { label: 'Fast Charge Support', value: v.specs.charging.fastChargeSupported ? 'Yes' : 'No' },
        { label: 'Fast Charge Time', value: v.specs.charging.fastTime ? formatChargeTime(v.specs.charging.fastTime) : '—' },
        { label: 'Connector / Charger', value: v.specs.charging.portType },
      ],
    },
    {
      title: 'Motor & Performance',
      rows: [
        { label: 'Motor Architecture', value: v.specs.motor.type },
        { label: 'Continuous Power', value: formatPower(v.specs.motor.power) },
        { label: 'Peak Power', value: v.specs.motor.peakPower ? formatPower(v.specs.motor.peakPower) : '—' },
        { label: 'Torque', value: `${v.specs.motor.torque} Nm` },
        { label: 'Top Speed', value: `${v.specs.performance.topSpeed} km/h` },
        { label: 'Acceleration', value: v.specs.performance.acceleration ?? '—' },
      ],
    },
    {
      title: 'Dimensions & Practicality',
      rows: [
        { label: 'Kerb Weight', value: v.specs.dimensions.weight ? `${v.specs.dimensions.weight} kg` : '—' },
        { label: 'Seat Height', value: v.specs.dimensions.seatHeight ? `${v.specs.dimensions.seatHeight} mm` : '—' },
        { label: 'Ground Clearance', value: v.specs.dimensions.groundClearance ? `${v.specs.dimensions.groundClearance} mm` : '—' },
        { label: 'Underseat Boot Space', value: typeof v.specs.dimensions.bootSpace === 'number' ? `${v.specs.dimensions.bootSpace} L` : '—' },
      ],
    },
    {
      title: 'Smart Features & Safety',
      rows: [
        { label: 'Display', value: v.specs.features.display ?? '—' },
        { label: 'Riding Modes', value: v.specs.features.ridingModes?.join(', ') ?? '—' },
        { label: 'Reverse Mode', value: v.specs.features.reverseMode ? 'Yes' : 'No' },
        { label: 'Cruise Control', value: v.specs.features.cruiseControl ? 'Yes' : 'No' },
        { label: 'IP Rating', value: v.specs.features.ipRating ?? '—' },
        { label: 'App & Connectivity', value: v.specs.features.connectivity?.join(', ') ?? '—' },
      ],
    },
  ]

  return (
    <div className="space-y-3">
      {sections.map((section) => (
        <details
          key={section.title}
          open={section.defaultOpen}
          className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
        >
          <summary className="flex min-h-12 cursor-pointer items-center justify-between px-4 py-3 text-sm font-semibold text-[var(--color-text-primary)] hover:bg-[var(--color-bg-primary)]/40">
            <span className="inline-flex items-center gap-2">
              <ChevronDown
                size={16}
                className="-rotate-90 transition-transform duration-200 group-open:rotate-0 text-[var(--color-accent-primary)]"
                aria-hidden="true"
              />
              {section.title}
            </span>
            <span className="text-xs font-normal text-[var(--color-text-secondary)]">
              {section.rows.length} specs
            </span>
          </summary>

          <dl className="divide-y divide-[var(--color-border)] border-t border-[var(--color-border)] text-sm">
            {section.rows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 px-4 py-2.5">
                <dt className="text-[var(--color-text-secondary)]">{row.label}</dt>
                <dd className="text-right font-medium text-[var(--color-text-primary)]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  )
}
