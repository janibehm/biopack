import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CoffeesBeanCatalogueBlockType = ExtractPageBuilderType<'coffeesBeanCatalogueBlock'>

function renderHighlightedLine(text: string, emphasis?: string | null) {
  if (!emphasis) {
    return text
  }

  const index = text.toLowerCase().indexOf(emphasis.toLowerCase())

  if (index === -1) {
    return text
  }

  return (
    <>
      {text.slice(0, index)}
      <span className="font-serif italic">{text.slice(index, index + emphasis.length)}</span>
      {text.slice(index + emphasis.length)}
    </>
  )
}

export default function CoffeesBeanCatalogueBlock({block}: {block: CoffeesBeanCatalogueBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      <div className="mb-14 grid items-end justify-items-center gap-[clamp(16px,2vw,32px)] text-center md:grid-cols-[1fr_2fr] md:justify-items-stretch md:text-left">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {(block.heading || '').split('\n').map((line, index) => (
            <HighlightOnScroll
              key={`${line}-${index}`}
              as="span"
              className="block"
              fromClassName="opacity-30 text-biopack-text-muted"
              toClassName="opacity-100 text-biopack-text"
              delayMs={index * 180}
            >
              {renderHighlightedLine(line, block.emphasis)}
            </HighlightOnScroll>
          ))}
        </h2>
      </div>

      <div className="flex flex-col border-t border-biopack-line">
        <div className="hidden grid-cols-[92px_1.6fr_1fr_92px_92px_1.2fr] gap-4 border-b border-biopack-line py-4 font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted min-[801px]:grid">
          {block.columns?.map((column, index) => (
            <span key={`${column}-${index}`}>{column}</span>
          ))}
        </div>

        {block.rows?.map((row, index) => (
          <div
            key={row._key ?? `${row.code}-${index}`}
            className="grid cursor-default grid-cols-[92px_1fr] gap-x-4 gap-y-1 border-b border-biopack-line py-4 text-base transition-colors hover:bg-biopack-bg-accent min-[801px]:grid-cols-[92px_1.6fr_1fr_92px_92px_1.2fr] min-[801px]:items-center min-[801px]:gap-4"
          >
            <span className="font-mono text-xs tracking-[0.04em] text-biopack-text">{row.code}</span>
            <span>{row.material}</span>
            <span className="col-start-2 text-xs text-biopack-text-body min-[801px]:col-auto min-[801px]:text-base min-[801px]:text-biopack-text">{row.form}</span>
            <span className="col-start-2 font-mono text-xs tracking-[0.04em] text-biopack-text-body min-[801px]:col-auto min-[801px]:text-biopack-text">{row.tensile}</span>
            <span className="col-start-2 font-mono text-xs tracking-[0.04em] text-biopack-text-body min-[801px]:col-auto min-[801px]:text-biopack-text">{row.thermal}</span>
            <span className="col-start-2 text-xs text-biopack-text-body min-[801px]:col-auto min-[801px]:text-base min-[801px]:text-biopack-text">{row.endOfLife}</span>
          </div>
        ))}
      </div>
    </section>
  )
}