interface Props {
  claimed: number
  realWorld?: number
}

export default function RangeBar({ claimed, realWorld }: Props) {
  const real = realWorld ?? Math.round(claimed * 0.72)
  const pct = Math.min(100, Math.round((real / Math.max(1, claimed)) * 100))

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[var(--color-text-secondary)]">
          Real-world: <strong className="text-[var(--color-text-primary)]">{real} km</strong>
        </span>
        <span className="text-[var(--color-text-secondary)]">
          Claimed: {claimed} km ({pct}%)
        </span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Real-world range is ${pct}% of claimed range`}
      >
        <div
          className="h-full rounded-full bg-[var(--color-accent-secondary)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
