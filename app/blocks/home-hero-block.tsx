import {BlockContainer, BlockWrapper} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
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

  return (
    <BlockWrapper className="bg-biopack-bg-soft py-10 text-biopack-text-strong md:py-16">
      <BlockContainer className="space-y-10 border border-biopack-line bg-biopack-bg-soft px-6 py-8 shadow-[0_24px_80px_-48px_rgba(23,37,24,0.45)] sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 border-b border-biopack-line pb-5 text-[11px] uppercase tracking-[0.22em] text-biopack-forest-soft sm:flex-row sm:items-center sm:justify-between">
          <span>{block.eyebrowLeft}</span>
          <span>{block.eyebrowRight}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.95fr)] lg:items-center">
          <div>
            <h1 className="max-w-[11ch] text-5xl font-medium leading-[0.92] tracking-[-0.05em] text-biopack-text-strong sm:text-6xl lg:text-7xl">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mt-6 max-w-2xl text-base leading-7 text-biopack-text-soft sm:text-lg">
                {block.subheading}
              </p>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              {block.primaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.primaryButton.link}
                  className="inline-flex items-center justify-center rounded-full bg-biopack-forest px-6 py-3 text-sm font-medium text-white transition hover:bg-biopack-forest-strong"
                >
                  {block.primaryButton.buttonText}
                </ResolvedLink>
              ) : null}

              {block.secondaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.secondaryButton.link}
                  className="inline-flex items-center justify-center rounded-full border border-biopack-forest px-6 py-3 text-sm font-medium text-biopack-forest transition hover:bg-biopack-bg-accent"
                >
                  {block.secondaryButton.buttonText}
                </ResolvedLink>
              ) : null}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-biopack-line bg-[radial-gradient(circle_at_top_left,_rgba(248,245,236,0.94),_rgba(205,223,188,0.76)_45%,_rgba(90,122,88,0.95)_100%)] p-6 text-biopack-forest-strong">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_48%,rgba(20,40,24,0.16))]" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-biopack-forest-soft">
                  {block.materialLabel}
                </span>
                <span className="self-end rounded-full border border-[color:color-mix(in_oklch,var(--biopack-forest-soft)_25%,transparent)] bg-white/30 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-biopack-text-strong backdrop-blur-sm">
                  {block.materialCode}
                </span>
              </div>
            </div>

            {block.specs?.length ? (
              <div className="space-y-2 border-t border-biopack-line pt-4">
                {block.specs.map((spec, index) => (
                  <div
                    key={spec._key ?? `${spec.label}-${index}`}
                    className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-biopack-forest-soft"
                  >
                    <span>{spec.label}</span>
                    <span className="text-biopack-text-strong">{spec.value}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {marqueeItems.length ? (
          <div className="overflow-hidden border-y border-biopack-line py-4">
            <div className="animate-carousel flex min-w-max gap-8 whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-biopack-forest-soft">
              {marqueeItems.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        ) : null}
      </BlockContainer>
    </BlockWrapper>
  )
}