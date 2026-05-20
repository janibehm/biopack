import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {PrefetchRoute} from '@/app/components/ViewportMotion'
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
    <>
    <section
      data-hero="dark"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#0a120c] pt-[112px] text-[#f4f0e8]"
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

      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-[clamp(20px,4vw,64px)]">
        <div className="flex min-h-0 flex-1 items-center justify-center py-8">
          <div className="animate-home-enter flex w-full max-w-[1100px] flex-col items-center text-center" style={{animationDelay: '180ms'}}>
            {block.materialLabel ? (
              <span className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#d9d2bf]">
                <span aria-hidden className="inline-block h-px w-10 bg-[color:color-mix(in_oklch,#d9d2bf_70%,transparent)]" />
                {block.materialLabel}
                <span aria-hidden className="inline-block h-px w-10 bg-[color:color-mix(in_oklch,#d9d2bf_70%,transparent)]" />
              </span>
            ) : null}

            <h1 className="font-serif text-[clamp(60px,11vw,148px)] font-normal leading-[0.96] tracking-[-0.022em] text-[#fdf9ed] [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] lg:leading-[0.94]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mt-[clamp(24px,2.4vw,36px)] max-w-[54ch] text-[clamp(13.5px,1.15vw,17px)] leading-[1.6] text-[#e8e3d6] [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">
                {block.subheading}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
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
          className="animate-home-enter relative z-10 flex-shrink-0 overflow-hidden border-y border-[color:color-mix(in_oklch,#f4f0e8_22%,transparent)] bg-[color:color-mix(in_oklch,#0a120c_72%,transparent)] py-5 backdrop-blur-sm"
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
    <PrefetchRoute href="/about" delayMs={1200} />
    </>
  )
}
