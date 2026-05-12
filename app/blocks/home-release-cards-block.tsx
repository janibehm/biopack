import ResolvedLink from '@/app/components/ResolvedLink'
import SanityImage from '@/app/components/SanityImage'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeReleaseCardsBlockType = ExtractPageBuilderType<'homeReleaseCardsBlock'>

const toneClasses: Record<string, string> = {
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
}

export default function HomeReleaseCardsBlock({block}: {block: HomeReleaseCardsBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text">
        <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
          {block.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="max-w-[10ch] whitespace-pre-line font-serif text-4xl font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text sm:text-5xl lg:text-6xl">
            {block.heading}
          </h2>
        </div>

        {block.cards?.length ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {block.cards.map((card, index) => {
              const imageRef = card.image?.asset?._ref

              return (
                <ResolvedLink
                  key={card._key ?? `${card.title}-${index}`}
                  link={card.link}
                  className={`group flex h-full flex-col gap-5 transition-transform duration-300 hover:-translate-y-1.5 ${card.featured ? 'lg:-mt-8' : ''}`}
                >
                  <div className={`relative aspect-[5/6] overflow-hidden rounded-[4px] text-biopack-text ${toneClasses[card.tone || 'leaf'] || toneClasses.leaf} ${card.featured ? 'lg:aspect-[3/5]' : ''}`}>
                    {imageRef ? (
                      <SanityImage
                        id={imageRef}
                        alt={card.image?.alt || card.title || card.label || ''}
                        crop={card.image?.crop}
                        hotspot={card.image?.hotspot}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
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