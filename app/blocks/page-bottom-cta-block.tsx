import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {AnimatedCount} from '@/app/components/ViewportMotion'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {DereferencedLink, ExtractPageBuilderType, PageBuilderSection} from '@/sanity/lib/types'

type LegacyPageBottomCtaBlock = Extract<
  PageBuilderSection,
  {
    _type:
      | 'aboutCuppingCtaBlock'
      | 'coffeesWholesaleSampleCtaBlock'
      | 'roastingSpecSheetsCtaBlock'
      | 'homeSubscriptionCtaBlock'
  }
>

type UnifiedPageBottomCtaBlock = ExtractPageBuilderType<'pageBottomCtaBlock'>

type PageBottomCtaBlockType = LegacyPageBottomCtaBlock | UnifiedPageBottomCtaBlock

type CTAImage = {
  asset?: {
    _ref?: string | null
  } | null
  alt?: string | null
  crop?: {
    _type?: 'sanity.imageCrop'
    top?: number
    bottom?: number
    left?: number
    right?: number
  } | null
  hotspot?: {
    _type?: 'sanity.imageHotspot'
    x?: number
    y?: number
    height?: number
    width?: number
  } | null
}

type CTAVideo = {
  asset?: {
    _ref?: string | null
  } | null
  autoplay?: boolean | null
  loop?: boolean | null
  muted?: boolean | null
  showControls?: boolean | null
  poster?: CTAImage | null
}

type CTAButton = {
  buttonText?: string | null
  link?: DereferencedLink | null
}

const toneClasses: Record<'leaf' | 'pulp' | 'fiber', string> = {
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
}

const toneBaseBg: Record<'leaf' | 'pulp' | 'fiber', string> = {
  leaf: 'bg-biopack-forest',
  pulp: 'bg-biopack-wheat',
  fiber: 'bg-biopack-wheat',
}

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

function resolveTone(block: PageBottomCtaBlockType): 'leaf' | 'pulp' | 'fiber' {
  if (block._type === 'pageBottomCtaBlock') {
    return block.tone || 'leaf'
  }

  if (block._type === 'coffeesWholesaleSampleCtaBlock') {
    return 'pulp'
  }

  if (block._type === 'roastingSpecSheetsCtaBlock') {
    return 'fiber'
  }

  return 'leaf'
}

function resolveHeadingClass(hasStat: boolean) {
  return hasStat
    ? 'mb-12 font-serif text-[clamp(40px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text'
    : 'mb-12 font-serif text-[clamp(40px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text'
}

function resolveContentPaddingClass(tone: 'leaf' | 'pulp' | 'fiber') {
  return tone === 'fiber'
    ? 'px-[clamp(20px,4vw,64px)] py-[clamp(28px,8vw,120px)]'
    : 'px-[clamp(20px,4vw,64px)] py-[clamp(32px,9vw,140px)]'
}

function hasStatFields(
  block: PageBottomCtaBlockType,
): block is Extract<PageBottomCtaBlockType, {_type: 'pageBottomCtaBlock' | 'homeSubscriptionCtaBlock'}> {
  return block._type === 'pageBottomCtaBlock' || block._type === 'homeSubscriptionCtaBlock'
}

export default function PageBottomCtaBlock({block}: {block: PageBottomCtaBlockType}) {
  const tone = resolveTone(block)
  const statValue = hasStatFields(block) ? block.statValue || '' : ''
  const statLabel = hasStatFields(block) ? block.statLabel || '' : ''
  const hasStat = Boolean(statValue)
  const bodyText = block.body ?? ''
  const bodyWithoutLeadIn = bodyText.replace(/^Join the\s+/i, '')
  const hasExplicitPlus = /\+$/.test(statValue)
  const statSuffix = !hasExplicitPlus && statLabel === 'brands' ? '+' : ''
  const hasMedia = Boolean(block.video?.asset?._ref || block.image?.asset?._ref)
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)
  const button = block.button as CTAButton | null | undefined
  const image = block.image as CTAImage | null | undefined
  const video = block.video as CTAVideo | null | undefined

  return (
    <section className="relative w-full overflow-hidden bg-biopack-bg text-biopack-text">
      <div className="grid items-stretch min-[901px]:grid-cols-2">
        <div className={`flex flex-col justify-center ${resolveContentPaddingClass(tone)}`}>
          <div className="mx-auto w-full max-w-[44ch] text-center">
            {block.eyebrow ? (
              <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
            ) : null}

            <h2 className={resolveHeadingClass(hasStat)}>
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
                    <AnimatedCount value={statValue} suffix={statSuffix} />
                  </strong>
                ) : null}
                {hasStat && bodyText.match(/^Join the\s+/i) ? bodyWithoutLeadIn : bodyText}
              </p>
            ) : null}

            {button?.buttonText ? (
              <ResolvedLink
                link={button.link}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-biopack-text px-7 py-5 text-base font-medium text-biopack-bg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-biopack-forest"
              >
                <span>{button.buttonText}</span>
                <span aria-hidden="true">↗</span>
              </ResolvedLink>
            ) : null}
          </div>
        </div>

        <div className={`relative min-h-[60vh] overflow-hidden ${toneBaseBg[tone]} min-[901px]:min-h-0`}>
          <div className={`absolute inset-0 opacity-45 ${toneClasses[tone]}`} />
          {hasMedia ? (
            <SanityMedia
              image={image}
              video={video}
              alt={image?.alt || block.heading || ''}
              className={['absolute inset-0 h-full w-full scale-[1.01] object-cover will-change-transform', mediaFilterClass].join(' ')}
            />
          ) : null}
        </div>
      </div>
    </section>
  )
}