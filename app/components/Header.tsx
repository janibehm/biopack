'use client'

import {useEffect, useState} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

const navLinks = [
  {label: 'Home', href: '/'},
  {label: 'Origins', href: '/innovation'},
  {label: 'Roasting', href: '/technology'},
  {label: 'Coffees', href: '/applications'},
  {label: 'About', href: '/about'},
  {label: 'Contact', href: '/contact'},
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const closeMobileMenu = () => setMobileOpen(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12)

    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 border-b px-[clamp(20px,4vw,64px)] py-4 backdrop-blur-[20px] transition-colors duration-300',
        isScrolled
          ? 'border-biopack-line bg-[color:color-mix(in_oklch,var(--biopack-bg)_88%,transparent)]'
          : 'border-transparent bg-[color:color-mix(in_oklch,var(--biopack-bg)_80%,transparent)]',
      ].join(' ')}
    >
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 max-[900px]:grid-cols-[1fr_auto]">
        <Link href="/" onClick={closeMobileMenu} className="flex items-baseline gap-2 font-serif text-[24px] tracking-[-0.015em] text-biopack-text-strong">
          <span className="mt-[1px] inline-block h-3 w-3 rounded-full bg-biopack-forest" aria-hidden="true" />
          <span>Meridian</span>
          <span className="hidden whitespace-nowrap rounded-full border border-biopack-line px-2 py-1 font-mono text-[12px] uppercase tracking-[0.12em] text-biopack-text-muted min-[1100px]:inline-flex">
            M-001 / 26
          </span>
        </Link>

        <nav className="flex justify-center max-[900px]:hidden">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href)

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? 'page' : undefined}
                    className={[
                      'group relative block py-1 text-[12px] tracking-[0.02em] transition-colors',
                      isActive
                        ? 'text-biopack-text-strong'
                        : 'text-biopack-text-body hover:text-biopack-text-strong',
                    ].join(' ')}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute inset-x-0 bottom-0 h-px origin-left bg-biopack-text-strong transition-transform duration-300',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      ].join(' ')}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center justify-end gap-3">
          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="inline-flex items-center gap-2 rounded-full bg-biopack-forest px-5 py-3 text-[12px] tracking-[0.01em] text-biopack-bg transition-transform duration-200 hover:-translate-y-px hover:bg-biopack-forest-soft max-[900px]:hidden"
          >
            <span>Order beans</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-biopack-line text-biopack-text-strong min-[901px]:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              {mobileOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav className="min-[901px]:hidden">
          <div className="mt-4 border-t border-biopack-line pt-4">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = isActiveLink(link.href)

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? 'page' : undefined}
                      className={[
                        'flex items-center justify-between border-b border-biopack-line py-3 text-sm transition-colors',
                        isActive
                          ? 'text-biopack-text-strong'
                          : 'text-biopack-text-body hover:text-biopack-text-strong',
                      ].join(' ')}
                    >
                      <span>{link.label}</span>
                      <span aria-hidden="true" className="font-mono text-[11px] text-biopack-text-muted">
                        /{link.label.toLowerCase()}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-biopack-forest px-5 py-3 text-sm text-biopack-bg"
            >
              <span>Order beans</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
