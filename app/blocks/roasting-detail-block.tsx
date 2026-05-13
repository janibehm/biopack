import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingProcessCardsBlockType = ExtractPageBuilderType<'roastingProcessCardsBlock'>

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,var(--biopack-sage-soft)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,var(--biopack-wheat)_0%,transparent_60%),radial-gradient(circle_at_50%_50%,var(--biopack-forest)_0%,var(--biopack-forest-soft)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
}

const sizeClasses: Record<string, string> = {
  default: 'aspect-[6/5]',
  tall: 'aspect-[6/5]',
  wide: 'aspect-[6/5]',
}

const aspectRatioClasses: Record<string, string> = {
  '1/1': 'aspect-square',
  '6/5': 'aspect-[6/5]',
  '5/6': 'aspect-[5/6]',
  '4/5': 'aspect-[4/5]',
  '16/10': 'aspect-[16/10]',
}

function renderMarkedText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={`${part}-${index}`} className="font-serif italic text-biopack-text [font-size:1.06em]">
          {part.slice(1, -1)}
        </em>
      )
    }

    return part
  })
}

export default function RoastingProcessCardsBlock({block}: {block: RoastingProcessCardsBlockType}) {
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text">
      <div className="flex flex-col gap-[clamp(48px,8vh,80px)]">
        {block.cards?.map((card, index) => {
          const hasMedia = Boolean(card.video?.asset?._ref || card.image?.asset?._ref)

          return (
            <article
              key={card._key ?? `${card.number}-${index}`}
              className={[
                'grid items-start max-[900px]:grid-cols-1 max-[900px]:gap-6',
                card.reverse
                  ? 'grid-cols-[1.1fr_1fr]'
                  : 'grid-cols-[1fr_1.1fr]',
              ].join(' ')}
            >
              <span
                className={[
                  'hidden pt-3 font-mono text-xs uppercase tracking-[0.2em] text-biopack-text-muted',
                  card.reverse ? 'col-start-2 row-start-1 max-[900px]:col-start-1' : 'col-start-1 row-start-1',
                ].join(' ')}
              >
                {card.number}
              </span>

              <div
                className={
                  card.reverse
                    ? 'col-start-2 row-start-1 self-center pl-[clamp(32px,4vw,64px)] max-[900px]:col-start-1 max-[900px]:pl-0'
                    : 'col-start-1 row-start-1 self-center pr-[clamp(32px,4vw,64px)] max-[900px]:col-start-1 max-[900px]:pr-0'
                }
              >
                <div className="mx-auto w-full max-w-[52ch]">
                  <h2 className="mb-5 whitespace-pre-line font-serif text-[clamp(26px,3.2vw,44px)] font-normal leading-[1.08] tracking-[-0.014em] text-biopack-text">
                    {card.heading}
                  </h2>
                  <p className="text-base leading-[1.6] text-biopack-text-body">
                    {renderMarkedText(card.body || '')}
                  </p>
                </div>
              </div>

              <div
                className={[
                  'relative w-full overflow-hidden rounded-[4px]',
                  toneClasses[card.tone || 'leaf'] || toneClasses.leaf,
                  aspectRatioClasses[card.aspectRatio || (index === 0 ? '1/1' : '')] || sizeClasses[card.size || 'default'] || sizeClasses.default,
                  card.reverse
                    ? 'col-start-1 row-start-1 max-[900px]:col-start-1 max-[900px]:row-start-2'
                    : 'col-start-2 row-start-1 max-[900px]:col-start-1 max-[900px]:row-start-2',
                ].join(' ')}
              >
                {hasMedia ? (
                  <SanityMedia
                    image={card.image}
                    video={card.video}
                    alt={card.image?.alt || card.heading || card.label || ''}
                    className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px]" />
                )}
                <span className="absolute left-[14px] top-[14px] rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                  {card.label}
                </span>
                <span className="absolute bottom-[14px] right-[14px] font-mono text-[10px] uppercase tracking-[0.1em] text-biopack-text-muted">
                  {card.corner}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}