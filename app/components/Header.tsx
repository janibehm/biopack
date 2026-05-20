'use client'

import {useEffect, useLayoutEffect, useState} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

import CompassLogo from '@/app/components/CompassLogo'

const navLinks = [
  {label: 'Home', href: '/'},
  {label: 'Process', href: '/process'},
  {label: 'Coffees', href: '/coffees'},
  {label: 'Contact', href: '/contact'},
]

// Use layout effect on the client to avoid pre-paint flash; fall back to useEffect during SSR
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export default function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [overDarkHero, setOverDarkHero] = useState(false)
  const [trackedPath, setTrackedPath] = useState(pathname)
  const closeMobileMenu = () => setMobileOpen(false)

  // Reset hero-state synchronously on route change so the new page paints with the correct color
  if (pathname !== trackedPath) {
    setTrackedPath(pathname)
    setOverDarkHero(false)
  }

  useIsomorphicLayoutEffect(() => {
    const hero = document.querySelector('[data-hero="dark"]')
    const HEADER_OFFSET = 80

    const update = () => {
      setIsScrolled(window.scrollY > 12)
      if (hero) {
        const rect = hero.getBoundingClientRect()
        setOverDarkHero(rect.bottom > HEADER_OFFSET)
      } else {
        setOverDarkHero(false)
      }
    }

    update()
    window.addEventListener('scroll', update, {passive: true})
    window.addEventListener('resize', update, {passive: true})

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 border-b px-[clamp(20px,4vw,64px)] py-4 transition-colors duration-300',
        overDarkHero
          ? 'border-[color:color-mix(in_oklch,#f4f0e8_18%,transparent)] bg-[color:color-mix(in_oklch,#0a120c_38%,transparent)] backdrop-blur-[28px] backdrop-saturate-[1.15]'
          : isScrolled
            ? 'border-biopack-line bg-[color:color-mix(in_oklch,var(--biopack-bg)_88%,transparent)] backdrop-blur-[20px]'
            : 'border-transparent bg-[color:color-mix(in_oklch,var(--biopack-bg)_80%,transparent)] backdrop-blur-[20px]',
      ].join(' ')}
    >
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-6 max-[900px]:grid-cols-[1fr_auto]">
        <Link
          href="/"
          onClick={closeMobileMenu}
          className={[
            'flex items-center gap-2 text-[20px] leading-none transition-colors duration-300',
            overDarkHero ? 'text-[#fdf9ed]' : 'text-biopack-text-strong',
          ].join(' ')}
        >
          <CompassLogo
            className={[
              'h-[26px] w-[26px] transition-colors duration-300',
              overDarkHero ? 'text-[#d9bc8e]' : 'text-biopack-forest',
            ].join(' ')}
          />
          <span
            className="font-medium uppercase tracking-[0.05em]"
            style={{fontFamily: 'var(--font-playfair-display), Georgia, serif'}}
          >
            Meridian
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
                      'group relative block py-1 text-[12px] tracking-[0.02em] transition-colors duration-300',
                      overDarkHero
                        ? isActive
                          ? 'text-[#fdf9ed]'
                          : 'text-[#d4cdb9] hover:text-[#fdf9ed]'
                        : isActive
                          ? 'text-biopack-text-strong'
                          : 'text-biopack-text-body hover:text-biopack-text-strong',
                    ].join(' ')}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute inset-x-0 bottom-0 h-px origin-left transition-all duration-300',
                        overDarkHero ? 'bg-[#fdf9ed]' : 'bg-biopack-text-strong',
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
            className={[
              'inline-flex items-center gap-2 rounded-full px-5 py-3 text-[12px] tracking-[0.01em] transition-all duration-300 hover:-translate-y-px max-[900px]:hidden',
              overDarkHero
                ? 'bg-[#f4f0e8] text-[#15281f] hover:bg-[#fdf9ed]'
                : 'bg-biopack-forest text-biopack-bg hover:bg-biopack-forest-soft',
            ].join(' ')}
          >
            <span>Order beans</span>
            <span aria-hidden="true">↗</span>
          </Link>

          <button
            type="button"
            className={[
              'inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 min-[901px]:hidden',
              overDarkHero
                ? 'border-[color:color-mix(in_oklch,#f4f0e8_45%,transparent)] text-[#fdf9ed]'
                : 'border-biopack-line text-biopack-text-strong',
            ].join(' ')}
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
          <div
            className={[
              'mt-4 border-t pb-6 pt-4 transition-colors duration-300',
              overDarkHero
                ? 'border-[color:color-mix(in_oklch,#f4f0e8_18%,transparent)]'
                : 'border-biopack-line',
            ].join(' ')}
          >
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
                        'flex items-center border-b py-3 text-sm transition-colors duration-300',
                        overDarkHero
                          ? 'border-[color:color-mix(in_oklch,#f4f0e8_18%,transparent)]'
                          : 'border-biopack-line',
                        overDarkHero
                          ? isActive
                            ? 'text-biopack-bg'
                            : 'text-[color:color-mix(in_oklch,var(--biopack-bg)_78%,transparent)] hover:text-biopack-bg'
                          : isActive
                            ? 'text-biopack-text-strong'
                            : 'text-biopack-text-body hover:text-biopack-text-strong',
                      ].join(' ')}
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
