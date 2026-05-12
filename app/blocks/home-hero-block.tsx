import ResolvedLink from '@/app/components/ResolvedLink'
import SanityImage from '@/app/components/SanityImage'
import {ParallaxShift} from '@/app/components/ViewportMotion'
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
  const imageRef = block.image?.asset?._ref

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-16 pt-[112px] text-biopack-text">
      <div
        className="animate-home-enter mb-[clamp(36px,5vh,64px)] flex flex-col gap-3 border-b border-biopack-line pb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted sm:flex-row sm:items-center sm:justify-between"
        style={{animationDelay: '60ms'}}
      >
          <span>{block.eyebrowLeft}</span>
          <span>{block.eyebrowRight}</span>
        </div>

        <div className="grid flex-1 gap-[clamp(40px,6vw,100px)] lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div className="animate-home-enter" style={{animationDelay: '140ms'}}>
            <h1 className="mb-6 max-w-[11ch] font-serif text-5xl font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text sm:text-6xl lg:text-[clamp(48px,7vw,112px)]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mb-7 max-w-[48ch] text-base leading-[1.55] text-biopack-text-body">
                {block.subheading}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-3">
              {block.primaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.primaryButton.link}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-biopack-text px-7 py-5 text-base font-medium text-biopack-bg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-biopack-forest"
                >
                  <span>{block.primaryButton.buttonText}</span>
                  <span aria-hidden="true">↗</span>
                </ResolvedLink>
              ) : null}

              {block.secondaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.secondaryButton.link}
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-biopack-line-strong px-7 py-5 text-base font-medium text-biopack-text transition-transform duration-200 hover:-translate-y-0.5 hover:border-biopack-text"
                >
                  <span>{block.secondaryButton.buttonText}</span>
                  <span aria-hidden="true">→</span>
                </ResolvedLink>
              ) : null}
            </div>
          </div>

          <div className="animate-home-enter" style={{animationDelay: '220ms'}}>
            <ParallaxShift amount={0.06}>
              <aside className="flex flex-col gap-5">
                <div className="relative aspect-[4/5] w-full max-h-[540px] overflow-hidden rounded-[4px] border border-biopack-line bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)] text-biopack-text">
                  {imageRef ? (
                    <SanityImage
                      id={imageRef}
                      alt={block.image?.alt || block.materialLabel || ''}
                      crop={block.image?.crop}
                      hotspot={block.image?.hotspot}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_48%,rgba(20,40,24,0.16))]" />
                  <div className="relative h-full">
                    <span className="absolute left-4 top-4 rounded-[2px] border border-biopack-line bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                      {block.materialLabel}
                    </span>
                    <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.1em] text-biopack-text-muted">
                      {block.materialCode}
                    </span>
                  </div>
                </div>

                {block.specs?.length ? (
                  <div className="flex flex-col gap-3 border-t border-biopack-line pt-4">
                    {block.specs.map((spec, index) => (
                      <div
                        key={spec._key ?? `${spec.label}-${index}`}
                        className="flex items-center justify-between gap-4 font-mono text-[12px] tracking-[0.06em]"
                      >
                        <span className="uppercase text-biopack-text-muted">{spec.label}</span>
                        <span className="text-biopack-text">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </aside>
            </ParallaxShift>
          </div>
        </div>

        {marqueeItems.length ? (
          <div className="animate-home-enter relative mt-[clamp(40px,7vh,72px)] overflow-hidden border-y border-biopack-line py-5" style={{animationDelay: '300ms'}}>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-[linear-gradient(90deg,var(--biopack-bg),transparent)]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-[linear-gradient(270deg,var(--biopack-bg),transparent)]" />
            <div className="animate-carousel flex min-w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-body">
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