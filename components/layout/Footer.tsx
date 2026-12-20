import Link from 'next/link'
import { Zap } from 'lucide-react'
import { POPULAR_COMPARISONS, SUPPORTED_CITIES } from '@/lib/seo'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-[#111827] pb-20 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-extrabold text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-primary)] text-white">
                <Zap size={16} aria-hidden="true" />
              </span>
              <span>EVPedia</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              India&apos;s electric two-wheeler decision engine. Verified real-world range,
              state-wise subsidy checks, and transparent petrol vs. EV ownership math.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Decision Tools
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li><Link href="/tools/wizard" className="hover:text-white">Find My EV Wizard</Link></li>
              <li><Link href="/tools/tco" className="hover:text-white">Petrol vs EV TCO Calculator</Link></li>
              <li><Link href="/tools/subsidy" className="hover:text-white">State Subsidy Checker</Link></li>
              <li><Link href="/compare" className="hover:text-white">Side-by-Side Compare</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              Popular Comparisons
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              {POPULAR_COMPARISONS.map((pair) => (
                <li key={pair.label}>
                  <Link
                    href={`/compare?v=${pair.slugs.join(',')}`}
                    className="hover:text-white"
                  >
                    {pair.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
              EVs by City
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-400">
              {SUPPORTED_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/city/${city.slug}`}
                    className="hover:text-white"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} EVPedia India. Independent EV data &amp; buyer tools.</p>
          <p>Prices &amp; subsidies are indicative; confirm final invoice at your city dealership.</p>
        </div>
      </div>
    </footer>
  )
}
