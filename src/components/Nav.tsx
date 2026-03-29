'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'HOME' },
  { href: '/work', label: 'WORK' },
  { href: '/blog', label: 'BLOG' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <header className="border-b border-paper w-full sticky top-0 z-50 bg-ink">
      <nav className="max-w-4xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-ndot text-xs tracking-widest text-paper hover:bg-paper hover:text-ink px-1 py-0.5 shrink-0"
        >
          PS.
        </Link>
        <ul className="flex items-center">
          {links.map(({ href, label }) => {
            const isActive =
              pathname === href ||
              (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`font-ndot text-xs tracking-widest px-3 py-1.5 border-y border-r first:border-l border-transparent ${
                    isActive
                      ? 'bg-paper text-ink border-paper'
                      : 'text-paper hover:bg-paper hover:text-ink border-paper'
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
