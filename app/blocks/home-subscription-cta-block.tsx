import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {AnimatedCount} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeSubscriptionCtaBlockType = ExtractPageBuilderType<'homeSubscriptionCtaBlock'>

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

export default function HomeSubscriptionCtaBlock({block}: {block: HomeSubscriptionCtaBlockType}) {
  const bodyText = block.body ?? ''
  const hasStat = Boolean(block.statValue)
  const bodyWithoutLeadIn = bodyText.replace(/^Join the\s+/i, '')
  const hasExplicitPlus = /\+$/.test(block.statValue || '')
  const statSuffix = !hasExplicitPlus && block.statLabel === 'brands' ? '+' : ''
  const hasMedia = Boolean(block.video?.asset?._ref || block.image?.asset?._ref)
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)

  return (
    <section className="relative w-full overflow-hidden bg-biopack-bg py-[clamp(80px,12vh,140px)] text-biopack-text">
        <div className="absolute inset-y-[-10%] left-1/2 right-[-10%] z-0 opacity-45 bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]" />
        {hasMedia ? (
          <div className="absolute inset-y-[-10%] left-1/2 right-[-10%] z-0 overflow-hidden">
            <SanityMedia
              image={block.image}
              video={block.video}
              alt={block.image?.alt || block.heading || ''}
              className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
            />
          </div>
        ) : null}
        <div className="relative z-10 w-1/2 px-[clamp(20px,4vw,64px)] max-[900px]:w-full">
          <div className="text-center">
            {block.eyebrow ? (
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
            ) : null}

            <h2 className="mb-12 font-serif text-4xl font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text sm:text-5xl lg:text-[clamp(48px,7vw,112px)]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h2>

            {block.body ? (
              <p className="mx-auto mb-12 max-w-[42ch] text-base leading-[1.65] text-biopack-text-body">
                {hasStat && bodyText.match(/^Join the\s+/i) ? 'Join the ' : null}
                {hasStat ? (
                  <strong className="mr-1 font-mono text-[22px] font-normal not-italic text-biopack-text">
                    <AnimatedCount value={block.statValue || ''} suffix={statSuffix} />
                  </strong>
                ) : null}
                {hasStat && bodyText.match(/^Join the\s+/i) ? bodyWithoutLeadIn : bodyText}
              </p>
            ) : null}

            {block.button?.buttonText ? (
              <ResolvedLink
                link={block.button.link}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-biopack-text px-7 py-5 text-base font-medium text-biopack-bg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-biopack-forest"
              >
                <span>{block.button.buttonText}</span>
                <span aria-hidden="true">↗</span>
              </ResolvedLink>
            ) : null}
          </div>
        </div>
    </section>
  )
}