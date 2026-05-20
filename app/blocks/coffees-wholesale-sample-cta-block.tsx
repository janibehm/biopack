import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CoffeesWholesaleSampleCtaBlockType = ExtractPageBuilderType<'coffeesWholesaleSampleCtaBlock'>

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

export default function CoffeesWholesaleSampleCtaBlock({block}: {block: CoffeesWholesaleSampleCtaBlockType}) {
  const hasMedia = Boolean(block.video?.asset?._ref || block.image?.asset?._ref)
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)

  return (
    <section className="relative w-full overflow-hidden bg-biopack-bg text-biopack-text">
      <div className="grid items-stretch min-[901px]:grid-cols-2">
        <div className="flex flex-col justify-center px-[clamp(20px,4vw,64px)] py-[clamp(80px,12vh,140px)]">
          <div className="mx-auto w-full max-w-[44ch] text-center">
            {block.eyebrow ? (
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
            ) : null}

            <h2 className="mb-12 font-serif text-[clamp(40px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h2>

            {block.body ? (
              <p className="mx-auto mb-12 max-w-[42ch] text-base leading-[1.65] text-biopack-text-body">{block.body}</p>
            ) : null}

            {block.button?.buttonText ? (
              <ResolvedLink
                link={block.button.link}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-biopack-text px-7 py-5 text-base text-biopack-bg transition hover:bg-biopack-forest"
              >
                <span>{block.button.buttonText}</span>
                <span aria-hidden="true">↗</span>
              </ResolvedLink>
            ) : null}
          </div>
        </div>

        <div className="relative min-h-[60vh] overflow-hidden min-[901px]:min-h-0">
          <div className="absolute inset-0 opacity-45 bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]" />
          {hasMedia ? (
            <SanityMedia
              image={block.image}
              video={block.video}
              alt={block.image?.alt || block.heading || ''}
              className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
            />
          ) : null}
        </div>
      </div>
    </section>
  )
}