import {BlockContainer, BlockWrapper} from '@/app/blocks/BlockLayout'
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
  return (
    <BlockWrapper className="bg-biopack-bg-muted text-biopack-text-strong">
      <BlockContainer className="space-y-10">
        <div className="space-y-4">
          {block.eyebrow ? (
            <p className="text-[11px] uppercase tracking-[0.24em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="max-w-[10ch] text-4xl font-medium leading-[0.96] tracking-[-0.05em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
            {(block.heading || '').split('\n').map((line, index) => (
              <span key={`${line}-${index}`} className="block">
                {renderHighlightedLine(line, block.emphasis)}
              </span>
            ))}
          </h2>
        </div>

        {block.lede ? (
          <p className="max-w-3xl font-serif text-2xl leading-[1.18] tracking-[-0.02em] text-biopack-forest sm:text-3xl lg:text-4xl">
            {block.lede}
          </p>
        ) : null}

        {block.stats?.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {block.stats.map((stat, index) => (
              <div
                key={stat._key ?? `${stat.value}-${index}`}
                className="rounded-[1.75rem] border border-biopack-line bg-biopack-bg-soft p-6"
              >
                <div className="text-4xl font-medium tracking-[-0.05em] text-biopack-text-strong sm:text-5xl">
                  {stat.value}
                  <span className="ml-1 text-xl text-biopack-text-soft">{stat.suffix}</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-biopack-text-soft">{stat.label}</p>
              </div>
            ))}
          </div>
        ) : null}

        {block.certifications?.length ? (
          <div className="grid overflow-hidden rounded-[2rem] border border-biopack-line bg-biopack-bg-panel md:grid-cols-2 xl:grid-cols-3">
            {block.certifications.map((certification, index) => (
              <div
                key={certification._key ?? `${certification.title}-${index}`}
                className="flex items-center justify-between gap-4 border-b border-biopack-line px-5 py-4 text-biopack-forest xl:[&:nth-last-child(-n+3)]:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <span className="font-serif text-lg leading-6">{certification.title}</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-biopack-text-muted">{certification.detail}</span>
              </div>
            ))}
          </div>
        ) : null}
      </BlockContainer>
    </BlockWrapper>
  )
}