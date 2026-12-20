import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { formatINRShort } from '@/lib/utils'
import { getEffectiveRealRange } from '@/lib/calculators'
import type { VehicleDTO } from '@/types/dto'

interface Props {
  content: string
  mentionedVehicles?: Record<string, VehicleDTO>
}

export default function PostBody({ content, mentionedVehicles = {} }: Props) {
  // Split Markdown around [vehicle:slug] tokens so inline EV decision cards render cleanly
  const segments = content.split(/(\[vehicle:[a-z0-9-]+\])/gi)

  return (
    <div className="space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
      {segments.map((segment, index) => {
        const match = segment.match(/^\[vehicle:([a-z0-9-]+)\]$/i)
        if (match) {
          const slug = match[1]
          const v = mentionedVehicles[slug]
          if (!v) return null
          return (
            <aside
              key={`${slug}-${index}`}
              className="my-5 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--color-accent-primary)]/40 bg-[var(--color-bg-secondary)] p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-primary)]">
                  {v.brand}
                </p>
                <p className="text-base font-bold text-[var(--color-text-primary)]">{v.name}</p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  {formatINRShort(v.price.onRoad)} on-road · {getEffectiveRealRange(v)} km real range ·{' '}
                  {v.specs.battery.capacity} kWh
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Link
                  href={`/vehicles/${v.slug}`}
                  className="inline-flex min-h-11 items-center rounded-xl bg-[var(--color-accent-primary)] px-4 text-xs font-bold text-white active:scale-95"
                >
                  View EV
                </Link>
                <Link
                  href={`/compare?v=${v.slug}`}
                  className="inline-flex min-h-11 items-center rounded-xl border border-[var(--color-border)] px-3 text-xs font-semibold text-[var(--color-text-primary)] active:scale-95"
                >
                  Compare
                </Link>
              </div>
            </aside>
          )
        }

        if (!segment.trim()) return null

        return (
          <ReactMarkdown
            key={index}
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => (
                <h2 className="mt-8 mb-3 text-xl font-bold text-[var(--color-text-primary)] md:text-2xl">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mt-6 mb-2 text-lg font-semibold text-[var(--color-text-primary)]">
                  {children}
                </h3>
              ),
              p: ({ children }) => <p className="leading-relaxed">{children}</p>,
              ul: ({ children }) => <ul className="list-disc space-y-1.5 pl-5">{children}</ul>,
              ol: ({ children }) => <ol className="list-decimal space-y-1.5 pl-5">{children}</ol>,
              strong: ({ children }) => (
                <strong className="font-semibold text-[var(--color-text-primary)]">{children}</strong>
              ),
              a: ({ href, children }) => (
                <Link
                  href={href ?? '#'}
                  className="text-[var(--color-accent-primary)] underline-offset-2 hover:underline"
                >
                  {children}
                </Link>
              ),
            }}
          >
            {segment}
          </ReactMarkdown>
        )
      })}
    </div>
  )
}
