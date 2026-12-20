'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Zap, Compass } from 'lucide-react'
import QuickSearch from '@/components/home/QuickSearch'

const NAV_LINKS = [
  { href: '/vehicles', label: 'Electric EVs' },
  { href: '/compare', label: 'Compare' },
  { href: '/tools/tco', label: 'TCO Savings' },
  { href: '/tools/subsidy', label: 'Subsidies' },
  { href: '/blog', label: 'Guides' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[var(--color-accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          aria-current={pathname === '/' ? 'page' : undefined}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 font-extrabold tracking-tight text-[var(--color-text-primary)] active:scale-95 transition-transform"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-primary)] text-white">
            <Zap size={17} aria-hidden="true" />
          </span>
          <span className="text-lg">
            EV<span className="text-[var(--color-accent-primary)]">Pedia</span>
          </span>
        </Link>

        <div className="hidden lg:block w-64">
          <QuickSearch compact />
        </div>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold transition-colors active:scale-95 ${
                  isActive
                    ? 'bg-teal-50 text-[var(--color-accent-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-slate-100 hover:text-[var(--color-text-primary)]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <Link
          href="/tools/wizard"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--color-accent-highlight)] px-4 py-2 text-sm font-bold text-white shadow-sm hover:opacity-95 active:scale-95 transition-all"
        >
          <Compass size={16} aria-hidden="true" />
          <span>Find My EV</span>
        </Link>
      </div>
    </header>
  )
}
