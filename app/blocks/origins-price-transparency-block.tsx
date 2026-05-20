import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type OriginsPriceTransparencyBlockType = ExtractPageBuilderType<'originsPriceTransparencyBlock'>

const toneClasses: Record<string, string> = {
  negative: 'bg-[linear-gradient(90deg,rgba(154,170,124,1)_0%,rgba(31,58,46,1)_100%)]',
  positive: 'bg-[linear-gradient(90deg,rgba(201,168,118,1)_0%,rgba(217,188,142,1)_100%)]',
  zero: 'bg-biopack-text-muted',
}

export default function OriginsPriceTransparencyBlock({block}: {block: OriginsPriceTransparencyBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      <div className="mx-auto max-w-[1000px]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}

        <h2 className="mb-5 mt-3 font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {block.heading}
        </h2>

        {block.subheading ? (
          <p className="mb-9 max-w-[60ch] text-base leading-[1.55] text-biopack-text-body">{block.subheading}</p>
        ) : null}

        {block.rows?.length ? (
          <div className="mb-9 flex flex-col gap-4 border-t border-biopack-line pt-6">
            {block.rows.map((row, index) => (
              <div
                key={row._key ?? `${row.year}-${index}`}
                className="grid grid-cols-[60px_1fr] items-center gap-4 md:grid-cols-[72px_1fr_280px] md:gap-6"
              >
                <span className="font-mono text-xs tracking-[0.1em] text-biopack-text-muted">
                  {row.year}
                </span>

                <div className="relative col-start-2 h-6 bg-transparent md:col-start-auto">
                  <div
                    className={[
                      row.tone === 'zero' ? 'h-6 w-1 rounded-[2px]' : 'h-6 rounded-[2px]',
                      toneClasses[row.tone || 'positive'] || toneClasses.positive,
                    ].join(' ')}
                    style={row.tone === 'zero' ? undefined : {width: row.width || '0%'}}
                  />
                </div>

                <span className="col-start-2 font-mono text-xs tracking-[0.05em] text-biopack-text-body md:col-start-auto">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        {block.button?.buttonText ? (
          <ResolvedLink
            link={block.button.link}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-biopack-text px-7 py-5 text-base text-biopack-bg transition hover:bg-biopack-forest"
          >
            <span>{block.button.buttonText}</span>
            <span aria-hidden="true">↗</span>
          </ResolvedLink>
        ) : null}
      </div>
    </section>
  )
}