import SanityMedia from '@/app/components/SanityMedia'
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
        <em key={`${part}-${index}`} className="font-serif italic text-[#fdf9ed] [font-size:1.1em]">
          {part.slice(1, -1)}
        </em>
      )
    }

    return part
  })
}

export default function RoastingHeroBlock({block}: {block: RoastingHeroBlockType}) {
  const headingLines = (block.heading || '').split('\n')
  const hasImage = Boolean(block.image?.asset?._ref)

  return (
    <section
      data-hero="dark"
      className="relative flex h-screen w-full flex-col overflow-hidden border-b border-[color:color-mix(in_oklch,#f4f0e8_22%,transparent)] bg-[#0e0a08] pt-[112px] text-[#f4f0e8]"
    >
      {hasImage ? (
        <SanityMedia
          image={block.image}
          alt={block.image?.alt || block.heading || ''}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[clamp(20px,4vw,64px)]">
        <div className="mb-[clamp(36px,5vh,60px)] flex flex-col gap-3 border-b border-[color:color-mix(in_oklch,#f4f0e8_22%,transparent)] pb-[20px] font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4cdb9] sm:flex-row sm:items-center sm:justify-between">
          <span>{block.eyebrowLeft}</span>
          <span>{block.eyebrowRight}</span>
        </div>

        <div className="flex min-h-0 flex-1 items-center py-8">
          <div className="grid w-full justify-items-center gap-8 text-center">
            <h1 className="font-serif text-[clamp(48px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-[#fdf9ed] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
              {headingLines.map((line, index) => (
                <span key={`${line}-${index}`} className="block overflow-hidden">
                  <span
                    className="animate-roasting-written-line relative inline-block whitespace-nowrap pr-[0.08em]"
                    style={{'--roasting-line-delay': `${index * 820}ms`} as CSSProperties}
                  >
                    {renderHighlightedLine(line, block.emphasis)}
                  </span>
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="max-w-[52ch] text-base leading-[1.55] text-[#e8e3d6] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
                {renderMarkedText(block.subheading)}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}