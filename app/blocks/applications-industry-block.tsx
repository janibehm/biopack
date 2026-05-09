import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ApplicationsIndustryBlockType = ExtractPageBuilderType<'applicationsIndustryBlock'>

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,rgba(154,170,124,0.95),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(201,168,118,0.9),transparent_60%),radial-gradient(circle_at_50%_50%,rgba(31,58,46,1),rgba(45,82,64,1)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,rgba(201,168,118,0.5)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,rgba(201,168,118,0.4)_0_1px,transparent_1px_6px),linear-gradient(160deg,rgba(217,188,142,1),rgba(201,168,118,1))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,rgba(154,170,124,0.95)_0%,transparent_50%),linear-gradient(180deg,rgba(122,138,92,1)_0%,rgba(31,58,46,1)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,rgba(244,240,232,0.6)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,rgba(217,188,142,0.65)_0_25%,transparent_70%),linear-gradient(140deg,rgba(224,217,202,1),rgba(201,168,118,1))]',
}

const sizeClasses: Record<string, string> = {
  default: 'aspect-[4/5] max-h-[560px]',
  tall: 'aspect-[3/5] max-h-[720px] max-[900px]:aspect-[4/5] max-[900px]:max-h-[520px]',
  wide: 'aspect-[6/5] max-h-[460px] max-[900px]:aspect-[4/5] max-[900px]:max-h-[520px]',
}

export default function ApplicationsIndustryBlock({block}: {block: ApplicationsIndustryBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="flex flex-col gap-[clamp(56px,9vh,100px)]">
        {block.industries?.map((industry, index) => (
          <article
            key={industry._key ?? `${industry.number}-${index}`}
            className="grid gap-[clamp(40px,6vw,100px)] md:grid-cols-2 md:items-center"
          >
            <div
              className={[
                'relative w-full overflow-hidden rounded-[4px]',
                toneClasses[industry.tone || 'leaf'] || toneClasses.leaf,
                sizeClasses[industry.size || 'default'] || sizeClasses.default,
                industry.reverse ? 'md:order-2' : '',
              ].join(' ')}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px]" />
              <span className="absolute left-[14px] top-[14px] rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                {industry.label}
              </span>
              <span className="absolute bottom-[14px] right-[14px] font-mono text-[10px] uppercase tracking-[0.1em] text-biopack-text-muted">
                {industry.corner}
              </span>
            </div>

            <div className={industry.reverse ? 'md:order-1' : ''}>
              <span className="mb-3 block border-b border-biopack-line pb-[10px] font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
                {industry.number}
              </span>
              <h2 className="mb-[18px] whitespace-pre-line font-serif text-[clamp(26px,3.2vw,44px)] font-normal leading-[1.08] tracking-[-0.014em] text-biopack-text-strong">
                {industry.heading}
              </h2>
              <p className="mb-6 max-w-[50ch] text-[15px] leading-[1.6] text-biopack-text-body">
                {industry.body}
              </p>

              <ul className="flex flex-col border-t border-biopack-line">
                {industry.specs?.map((spec, specIndex) => (
                  <li
                    key={spec._key ?? `${spec.label}-${specIndex}`}
                    className="flex items-center justify-between gap-4 border-b border-biopack-line py-[11px] text-[13px]"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-biopack-text-muted">
                      {spec.label}
                    </span>
                    <span className="font-mono text-xs tracking-[0.05em] text-biopack-text-strong">
                      {spec.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}