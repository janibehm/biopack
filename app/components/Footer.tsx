import Link from 'next/link'

const footerSections = [
  {
    title: 'Company',
    links: [
      {label: 'About', href: '/about'},
      {label: 'Innovation', href: '/innovation'},
      {label: 'Press', href: '/contact'},
      {label: 'Careers', href: '/contact'},
    ],
  },
  {
    title: 'Materials',
    links: [
      {label: 'PHA biopolymers', href: '/technology'},
      {label: 'Nano-cellulose', href: '/technology'},
      {label: 'Molded pulp', href: '/applications'},
      {label: 'Bio-foam', href: '/applications'},
    ],
  },
]

const reachItems = [
  {label: 'hello@biopack-solutions.com', href: 'mailto:hello@biopack-solutions.com'},
  {label: 'engineering@biopack-solutions.com', href: 'mailto:engineering@biopack-solutions.com'},
  {label: '123 Green-Tech Way'},
  {label: 'Helsinki / Singapore'},
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-biopack-text px-[clamp(20px,4vw,64px)] pb-6 pt-[clamp(48px,7vh,80px)] text-biopack-bg">
      <div className="grid gap-10 border-b border-[color:color-mix(in_oklch,var(--biopack-bg)_20%,transparent)] pb-12 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))] opacity-70">
            BioPack / Material Science
          </p>
          <p className="mt-4 max-w-[14ch] font-serif text-[clamp(26px,3vw,40px)] leading-[1.1] tracking-[-0.015em]">
            Render petroleum-based single-use packaging <span className="italic">obsolete by 2040.</span>
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title}>
            <h4 className="mb-[18px] font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))]">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-[10px] text-sm">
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
          <h4 className="mb-[18px] font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[color:color-mix(in_oklch,var(--biopack-bg)_60%,var(--biopack-text))]">
            Reach
          </h4>
          <ul className="flex flex-col gap-[10px] text-sm">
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
        <span>© {year} BioPack Solutions</span>
        <span>All materials carbon-accounted</span>
        <span>v.26.04 / build 4012</span>
      </div>

    </footer>
  )
}
