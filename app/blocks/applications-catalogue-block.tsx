import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ApplicationsCatalogueBlockType = ExtractPageBuilderType<'applicationsCatalogueBlock'>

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

export default function ApplicationsCatalogueBlock({block}: {block: ApplicationsCatalogueBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="max-w-[12ch] font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong">
          {(block.heading || '').split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {renderHighlightedLine(line, block.emphasis)}
            </span>
          ))}
        </h2>
      </div>

      <div className="flex flex-col border-t border-biopack-line">
        <div className="hidden grid-cols-[90px_1.6fr_1fr_90px_90px_1.2fr] gap-4 border-b border-biopack-line py-[14px] font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted md:grid">
          {block.columns?.map((column, index) => (
            <span key={`${column}-${index}`}>{column}</span>
          ))}
        </div>

        {block.rows?.map((row, index) => (
          <div
            key={row._key ?? `${row.code}-${index}`}
            className="grid gap-2 border-b border-biopack-line py-[14px] text-sm transition-colors hover:bg-biopack-bg-accent md:grid-cols-[90px_1.6fr_1fr_90px_90px_1.2fr] md:items-center md:gap-4"
          >
            <span className="font-mono text-xs tracking-[0.04em] text-biopack-text-strong">{row.code}</span>
            <span>{row.material}</span>
            <span className="text-biopack-text-body max-md:text-xs">{row.form}</span>
            <span className="font-mono text-xs tracking-[0.04em] text-biopack-text-strong max-md:text-biopack-text-body">{row.tensile}</span>
            <span className="font-mono text-xs tracking-[0.04em] text-biopack-text-strong max-md:text-biopack-text-body">{row.thermal}</span>
            <span className="max-md:text-xs max-md:text-biopack-text-body">{row.endOfLife}</span>
          </div>
        ))}
      </div>
    </section>
  )
}