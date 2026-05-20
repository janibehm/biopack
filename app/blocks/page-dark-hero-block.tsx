import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import type {CoffeesHeroBlock, RoastingHeroBlock} from '@/sanity.types'

type PageDarkHeroBlockType = CoffeesHeroBlock | RoastingHeroBlock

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
        <em key={`${part}-${index}`} className="font-serif italic [font-size:1.1em]">
          {part.slice(1, -1)}
        </em>
      )
    }

    return <span key={`${part}-${index}`}>{part}</span>
  })
}

export default function PageDarkHeroBlock({block}: {block: PageDarkHeroBlockType}) {
  const hasImage = Boolean(block.image?.asset?._ref)
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)
  const plateLabel = 'plateLabel' in block ? block.plateLabel : undefined

  return (
    <section
      data-hero="dark"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#0e0a08] pt-[112px] text-[#f4f0e8]"
    >
      {hasImage ? (
        <SanityMedia
          image={block.image}
          alt={block.image?.alt || block.heading || ''}
          className={['absolute inset-0 h-full w-full object-cover object-[35%_50%]! md:object-[50%_50%]!', mediaFilterClass].join(' ')}
        />
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,6,4,0.65)_0%,rgba(8,6,4,0.25)_30%,rgba(8,6,4,0.35)_65%,rgba(8,6,4,0.82)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(8,6,4,0.55)_100%)]"
      />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[clamp(20px,4vw,64px)]">
        <div className="flex min-h-0 flex-1 items-center justify-center py-8">
          <div className="animate-home-enter flex w-full max-w-[1100px] flex-col items-center text-center" style={{animationDelay: '180ms'}}>
            <h1 className="font-serif text-[clamp(60px,11vw,128px)] font-normal leading-[0.96] tracking-[-0.022em] text-[#fdf9ed] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)] lg:leading-[0.94]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mt-[clamp(24px,2.4vw,36px)] max-w-[54ch] text-[clamp(13.5px,1.15vw,17px)] leading-[1.6] text-[#e8e3d6] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
                {renderMarkedText(block.subheading)}
              </p>
            ) : null}
          </div>
        </div>

        <div
          className="animate-home-enter flex flex-wrap items-end justify-between gap-3 pb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4cdb9]"
          style={{animationDelay: '320ms'}}
        >
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="inline-block h-px w-8 bg-[#d4cdb9]" />
            <span>Scroll</span>
            <span aria-hidden className="animate-bounce text-[14px] leading-none">↓</span>
          </span>
          {plateLabel ? <span>{plateLabel}</span> : null}
        </div>
      </div>
    </section>
  )
}
