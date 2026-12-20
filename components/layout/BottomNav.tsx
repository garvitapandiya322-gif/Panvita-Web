'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Bike, GitCompare, Calculator, BookOpen } from 'lucide-react'

const ITEMS = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/vehicles', label: 'EVs', icon: Bike },
  { href: '/compare', label: 'Compare', icon: GitCompare },
  { href: '/tools/tco', label: 'Tools', icon: Calculator, matchPrefix: '/tools' },
  { href: '/blog', label: 'Guides', icon: BookOpen },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/95 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5">
        {ITEMS.map(({ href, label, icon: Icon, matchPrefix }) => {
          const active =
            href === '/'
              ? pathname === '/'
              : pathname.startsWith(matchPrefix ?? href)

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold active:scale-95 transition-transform ${
                  active
                    ? 'text-[var(--color-accent-primary)]'
                    : 'text-[var(--color-text-secondary)]'
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
