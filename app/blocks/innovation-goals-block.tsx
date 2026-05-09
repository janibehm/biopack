import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type InnovationGoalsBlockType = ExtractPageBuilderType<'innovationGoalsBlock'>

const toneClasses: Record<string, string> = {
  negative: 'bg-[linear-gradient(90deg,rgba(154,170,124,1)_0%,rgba(31,58,46,1)_100%)]',
  positive: 'bg-[linear-gradient(90deg,rgba(201,168,118,1)_0%,rgba(217,188,142,1)_100%)]',
  zero: 'bg-biopack-text-muted',
}

export default function InnovationGoalsBlock({block}: {block: InnovationGoalsBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="mx-auto max-w-[1000px]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}

        <h2 className="mb-[18px] mt-3 font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong">
          {block.heading}
        </h2>

        {block.subheading ? (
          <p className="mb-9 max-w-[60ch] text-base leading-[1.55] text-biopack-text-body">{block.subheading}</p>
        ) : null}

        {block.rows?.length ? (
          <div className="mb-9 flex flex-col gap-[14px] border-t border-biopack-line pt-6">
            {block.rows.map((row, index) => (
              <div
                key={row._key ?? `${row.year}-${index}`}
                className="grid gap-4 md:grid-cols-[70px_1fr_280px] md:items-center md:gap-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.1em] text-biopack-text-muted">
                  {row.year}
                </span>

                <div className="relative h-[22px] bg-transparent">
                  <div
                    className={[
                      row.tone === 'zero' ? 'h-[22px] w-1 rounded-[2px]' : 'h-[22px] rounded-[2px]',
                      toneClasses[row.tone || 'positive'] || toneClasses.positive,
                    ].join(' ')}
                    style={row.tone === 'zero' ? undefined : {width: row.width || '0%'}}
                  />
                </div>

                <span className="font-mono text-xs tracking-[0.05em] text-biopack-text-body">{row.value}</span>
              </div>
            ))}
          </div>
        ) : null}

        {block.button?.buttonText ? (
          <ResolvedLink
            link={block.button.link}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-biopack-text px-7 py-[18px] text-sm text-biopack-bg transition hover:bg-biopack-forest"
          >
            <span>{block.button.buttonText}</span>
            <span aria-hidden="true">↗</span>
          </ResolvedLink>
        ) : null}
      </div>
    </section>
  )
}