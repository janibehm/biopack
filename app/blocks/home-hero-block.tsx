import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeHeroBlockType = ExtractPageBuilderType<'homeHeroBlock'>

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

export default function HomeHeroBlock({block}: {block: HomeHeroBlockType}) {
  const marqueeItems = block.marqueeItems?.length
    ? [...block.marqueeItems, ...block.marqueeItems]
    : []
  const hasMedia = Boolean(block.video?.asset?._ref || block.image?.asset?._ref)

  return (
    <section
      data-hero="dark"
      className="relative flex min-h-[clamp(640px,92vh,940px)] w-full flex-col overflow-hidden bg-[#0a120c] pt-[112px] text-[#f4f0e8]"
    >
      {hasMedia ? (
        <SanityMedia
          image={block.image}
          video={block.video}
          alt={block.image?.alt || block.materialLabel || ''}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,10,0.62)_0%,rgba(8,16,10,0.18)_28%,rgba(8,16,10,0.22)_62%,rgba(8,16,10,0.82)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_22%,rgba(8,16,10,0.5)_100%)]"
      />

      <div className="relative z-10 flex flex-1 flex-col px-[clamp(20px,4vw,64px)]">
        <div
          className="animate-home-enter flex flex-col gap-3 border-b border-[color:color-mix(in_oklch,#f4f0e8_28%,transparent)] pb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#d4cdb9] sm:flex-row sm:items-center sm:justify-between"
          style={{animationDelay: '60ms'}}
        >
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#d9bc8e]" />
            {block.eyebrowLeft}
          </span>
          <span>{block.eyebrowRight}</span>
        </div>

        <div className="flex flex-1 items-center justify-center py-12">
          <div className="animate-home-enter flex w-full max-w-[1100px] flex-col items-center text-center" style={{animationDelay: '180ms'}}>
            {block.materialLabel ? (
              <span className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#d9d2bf]">
                <span aria-hidden className="inline-block h-px w-10 bg-[color:color-mix(in_oklch,#d9d2bf_70%,transparent)]" />
                {block.materialLabel}
                <span aria-hidden className="inline-block h-px w-10 bg-[color:color-mix(in_oklch,#d9d2bf_70%,transparent)]" />
              </span>
            ) : null}

            <h1 className="font-serif text-5xl font-normal leading-[0.94] tracking-[-0.022em] text-[#fdf9ed] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] sm:text-7xl lg:text-[clamp(64px,9vw,148px)]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mt-9 max-w-[54ch] text-[15px] leading-[1.65] text-[#e8e3d6] [text-shadow:0_1px_12px_rgba(0,0,0,0.4)] sm:text-base">
                {block.subheading}
              </p>
            ) : null}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {block.primaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.primaryButton.link}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#f4f0e8] px-7 py-5 text-base font-medium text-[#15281f] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#fdf9ed]"
                >
                  <span>{block.primaryButton.buttonText}</span>
                  <span aria-hidden="true">↗</span>
                </ResolvedLink>
              ) : null}

              {block.secondaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.secondaryButton.link}
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-[color:color-mix(in_oklch,#f4f0e8_55%,transparent)] bg-[color:color-mix(in_oklch,#0a120c_30%,transparent)] px-7 py-5 text-base font-medium text-[#fdf9ed] backdrop-blur-[2px] transition duration-200 hover:-translate-y-0.5 hover:border-[#fdf9ed] hover:bg-[color:color-mix(in_oklch,#f4f0e8_14%,transparent)]"
                >
                  <span>{block.secondaryButton.buttonText}</span>
                  <span aria-hidden="true">→</span>
                </ResolvedLink>
              ) : null}
            </div>
          </div>
        </div>

        <div
          className="animate-home-enter flex items-end justify-between gap-4 pb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d4cdb9]"
          style={{animationDelay: '320ms'}}
        >
          <span className="inline-flex items-center gap-3">
            <span aria-hidden className="inline-block h-px w-8 bg-[#d4cdb9]" />
            <span>Scroll</span>
            <span aria-hidden className="animate-bounce text-[14px] leading-none">↓</span>
          </span>
          <span>{block.materialCode}</span>
        </div>
      </div>

      {marqueeItems.length ? (
        <div
          className="animate-home-enter relative z-10 overflow-hidden border-y border-[color:color-mix(in_oklch,#f4f0e8_22%,transparent)] bg-[color:color-mix(in_oklch,#0a120c_72%,transparent)] py-5 backdrop-blur-sm"
          style={{animationDelay: '420ms'}}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-[linear-gradient(90deg,rgba(8,16,10,0.85),transparent)]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-[linear-gradient(270deg,rgba(8,16,10,0.85),transparent)]" />
          <div className="animate-carousel flex min-w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] text-[#d4cdb9]">
            {marqueeItems.map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span aria-hidden="true">·</span>
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
