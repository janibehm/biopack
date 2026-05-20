import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeReleaseCardsBlockType = ExtractPageBuilderType<'homeReleaseCardsBlock'>

const toneClasses: Record<string, string> = {
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
}

export default function HomeReleaseCardsBlock({block}: {block: HomeReleaseCardsBlockType}) {
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
        <div className="mb-[clamp(28px,7vw,96px)] grid items-end gap-[clamp(16px,2vw,32px)] text-center md:grid-cols-[1fr_2fr] md:text-left">
          {block.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="mx-auto max-w-[26ch] whitespace-pre-line font-serif text-[clamp(34px,5.2vw,60px)] font-normal leading-[1.04] tracking-[-0.018em] text-biopack-text md:mx-0">
            {(block.heading || '').split('\n').map((line, index) => (
              <HighlightOnScroll
                key={`${line}-${index}`}
                as="span"
                className="block"
                fromClassName="opacity-30 text-biopack-text-muted"
                toClassName="opacity-100 text-biopack-text"
                delayMs={index * 180}
              >
                {line}
              </HighlightOnScroll>
            ))}
          </h2>
        </div>

        {block.cards?.length ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {block.cards.map((card, index) => {
              const hasMedia = Boolean(card.video?.asset?._ref || card.image?.asset?._ref)

              return (
                <ResolvedLink
                  key={card._key ?? `${card.title}-${index}`}
                  link={card.link}
                  className="group flex h-full flex-col gap-5 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className={`relative aspect-[5/6] overflow-hidden rounded-[4px] text-biopack-text ${toneClasses[card.tone || 'leaf'] || toneClasses.leaf}`}>
                    {hasMedia ? (
                      <SanityMedia
                        image={card.image}
                        video={card.video}
                        alt={card.image?.alt || card.title || card.label || ''}
                        className={['absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]', mediaFilterClass].join(' ')}
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(0,0,0,0.15))] opacity-0 transition group-hover:opacity-100" />
                    <div className="relative h-full">
                      <span className="absolute left-[14px] top-[14px] rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                        {card.label}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="font-mono text-xs uppercase tracking-[0.2em] text-biopack-text-muted">{card.number}</div>
                    <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-biopack-text">{card.title}</h3>
                    <p className="max-w-[38ch] text-base leading-[1.5] text-biopack-text-body">{card.description}</p>
                    <span className="mt-2 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-biopack-text transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-[3px]">
                      Read the notes
                      <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </ResolvedLink>
              )
            })}
          </div>
        ) : null}
    </section>
  )
}