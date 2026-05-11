import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ScienceStatsBlockType = ExtractPageBuilderType<'scienceStatsBlock'>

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

export default function ScienceStatsBlock({block}: {block: ScienceStatsBlockType}) {
  const hasHeading = Boolean(block.heading?.trim()) && block.heading?.trim() !== block.eyebrow?.trim()

  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
        {hasHeading ? (
          <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
            {block.eyebrow ? (
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
            ) : null}
            <h2 className="max-w-[10ch] font-serif text-4xl font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h2>
          </div>
        ) : block.eyebrow ? (
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}

        {block.lede ? (
          <p className="mb-16 max-w-[30ch] font-serif text-2xl leading-[1.18] tracking-[-0.02em] text-biopack-forest sm:text-3xl lg:text-4xl">
            {block.lede}
          </p>
        ) : null}

        {block.stats?.length ? (
          <div className="mb-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {block.stats.map((stat, index) => (
              <div
                key={stat._key ?? `${stat.value}-${index}`}
                className="flex flex-col gap-2 border-t border-biopack-line pt-[18px]"
              >
                <div className="font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text-strong">
                  {stat.value}
                  <span className="text-inherit">{stat.suffix}</span>
                </div>
                <p className="max-w-[24ch] font-mono text-[11px] uppercase tracking-[0.15em] text-biopack-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        ) : null}

        {block.certifications?.length ? (
          <div className="grid border-t border-biopack-line md:grid-cols-2 xl:grid-cols-3">
            {block.certifications.map((certification, index) => (
              <div
                key={certification._key ?? `${certification.title}-${index}`}
                className="flex items-center justify-between gap-4 border-b border-biopack-line px-5 py-4 text-biopack-forest md:border-r xl:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
              >
                <span className="font-serif text-lg leading-6">{certification.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">{certification.detail}</span>
              </div>
            ))}
          </div>
        ) : null}
    </section>
  )
}