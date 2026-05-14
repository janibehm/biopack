import {ExtractPageBuilderType} from '@/sanity/lib/types'
import type {CSSProperties} from 'react'

type RoastingHeroBlockType = ExtractPageBuilderType<'roastingHeroBlock'>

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

function renderMarkedText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={`${part}-${index}`} className="font-serif italic text-biopack-text [font-size:1.1em]">
          {part.slice(1, -1)}
        </em>
      )
    }

    return part
  })
}

export default function RoastingHeroBlock({block}: {block: RoastingHeroBlockType}) {
  const headingLines = (block.heading || '').split('\n')

  return (
    <section className="w-full overflow-hidden border-b border-biopack-line bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-16 pt-[112px] text-biopack-text">
      <div className="mb-[clamp(36px,5vh,60px)] flex flex-col gap-3 border-b border-biopack-line pb-[20px] font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{block.eyebrowLeft}</span>
        <span>{block.eyebrowRight}</span>
      </div>

      <div className="grid gap-[clamp(40px,6vw,100px)] lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <h1 className="font-serif text-[clamp(48px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text">
          {headingLines.map((line, index) => (
            <span key={`${line}-${index}`} className="block overflow-hidden">
              <span
                className="animate-roasting-written-line relative inline-block whitespace-nowrap pr-[0.08em]"
                style={{'--roasting-line-delay': `${index * 1200}ms`} as CSSProperties}
              >
                {renderHighlightedLine(line, block.emphasis)}
              </span>
            </span>
          ))}
        </h1>

        {block.subheading ? (
          <p className="max-w-[52ch] text-base leading-[1.55] text-biopack-text-body">
            {renderMarkedText(block.subheading)}
          </p>
        ) : null}
      </div>
    </section>
  )
}