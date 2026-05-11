import Link from 'next/link'

const footerSections = [
  {
    title: 'Shop',
    links: [
      {label: 'Single origin', href: '/applications'},
      {label: 'Espresso', href: '/applications'},
      {label: 'Filter', href: '/applications'},
      {label: 'Subscriptions', href: '/contact'},
    ],
  },
  {
    title: 'Visit',
    links: [
      {label: 'Cafe — Punavuori', href: '/about'},
      {label: 'Roastery — Sornainen', href: '/about'},
      {label: 'Wholesale', href: '/contact'},
      {label: 'Press', href: '/contact'},
    ],
  },
]

const reachItems = [
  {label: 'hello@meridiancoffee.fi', href: 'mailto:hello@meridiancoffee.fi'},
  {label: 'roast@meridiancoffee.fi', href: 'mailto:roast@meridiancoffee.fi'},
  {label: 'Punavuorenkatu 12'},
  {label: 'Helsinki, Finland'},
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-biopack-text px-[clamp(20px,4vw,64px)] pb-6 pt-[clamp(48px,7vh,80px)] text-biopack-bg">
      <div className="grid gap-10 border-b border-[color:color-mix(in_oklch,var(--biopack-bg)_20%,transparent)] pb-12 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))] opacity-70">
            Meridian — Specialty Coffee
          </p>
          <p className="mt-4 max-w-[16ch] font-serif text-[clamp(28px,3vw,40px)] leading-[1.1] tracking-[-0.015em]">
            Single-origin coffee,<br />roasted with a steady hand,<br /><span className="italic">shipped the week it&apos;s ready.</span>
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title}>
            <h4 className="mb-5 font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))]">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-3 text-base">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="opacity-85 transition-opacity hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="mb-5 font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))]">
            Reach
          </h4>
          <ul className="flex flex-col gap-3 text-base">
            {reachItems.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} className="opacity-85 transition-opacity hover:opacity-100">
                    {item.label}
                  </a>
                ) : (
                  <span className="opacity-85">{item.label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))] sm:flex-row sm:items-center sm:justify-between">
        <span>© {year} Meridian Coffee Roasters Oy</span>
        <span>Direct-trade · transparent pricing</span>
        <span>v.26.04 · build 4012</span>
      </div>
    </footer>
  )
}
