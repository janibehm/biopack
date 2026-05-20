import Link from 'next/link'

import CompassLogo from '@/app/components/CompassLogo'

const siteLinks = [
  {label: 'Home', href: '/'},
  {label: 'Process', href: '/process'},
  {label: 'Coffees', href: '/coffees'},
  {label: 'Contact', href: '/contact'},
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-biopack-text px-[clamp(20px,4vw,64px)] pb-5 pt-[clamp(40px,5.5vh,72px)] text-biopack-bg">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-y-9 gap-x-12 pb-9 lg:grid-cols-[1.4fr_1fr] lg:gap-x-16 lg:pb-10">
          {/* Brand statement */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
              Specialty Coffee — Est. 2026
            </p>
            <Link
              href="/"
              className="mt-3 inline-flex items-center gap-2.5 text-biopack-bg transition-opacity hover:opacity-90 sm:gap-3"
            >
              <CompassLogo className="h-[clamp(26px,3vw,40px)] w-[clamp(26px,3vw,40px)] shrink-0 translate-y-[8%] text-[#d9bc8e]" />
              <span
                className="font-medium uppercase leading-[0.95] tracking-[0.05em] text-[clamp(32px,4vw,56px)]"
                style={{fontFamily: 'var(--font-playfair-display), Georgia, serif'}}
              >
                Meridian
              </span>
            </Link>
            <p className="mx-auto mt-5 max-w-[34ch] font-serif text-[clamp(15px,1.15vw,18px)] leading-[1.4] opacity-90 lg:mx-0">
              Single-origin specialty coffee, roasted to order in{' '}
              <span className="italic">small batches</span>.
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-1 gap-y-8 gap-x-10 text-center sm:grid-cols-2 lg:justify-self-end lg:self-start lg:gap-x-14 lg:text-left">
            <div>
              <h4 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">
                Navigate
              </h4>
              <ul className="flex flex-col gap-2.5 text-[14px]">
                {siteLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="group inline-block">
                      <span className="relative inline-block opacity-90 transition-opacity group-hover:opacity-100">
                        {link.label}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mx-auto max-w-[30ch] lg:mx-0">
              <h4 className="mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] opacity-60">
                Enquiries
              </h4>
              <p className="mb-4 text-[14px] leading-[1.5] opacity-85">
                Wholesale, press, or a question about a particular roast.
              </p>
              <Link href="/contact" className="group inline-flex items-center gap-2 text-[14px]">
                <span className="border-b border-[color:color-mix(in_oklch,var(--biopack-bg)_45%,transparent)] pb-0.5 transition-colors group-hover:border-biopack-bg">
                  Get in touch
                </span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="flex flex-col gap-2 border-t border-[color:color-mix(in_oklch,var(--biopack-bg)_18%,transparent)] pt-4 font-mono text-[11px] uppercase tracking-[0.12em] opacity-60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Meridian Coffee Roasters Oy</span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 transition-opacity hover:opacity-90"
          >
            <span>Back to top</span>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
