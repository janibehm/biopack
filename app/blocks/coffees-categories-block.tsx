import SanityMedia from '@/app/components/SanityMedia'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CoffeesCategoriesBlockType = ExtractPageBuilderType<'coffeesCategoriesBlock'>
type IndustryVideo = Parameters<typeof SanityMedia>[0]['video']

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,var(--biopack-sage-soft)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,var(--biopack-wheat)_0%,transparent_60%),radial-gradient(circle_at_50%_50%,var(--biopack-forest)_0%,var(--biopack-forest-soft)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
}

const sizeClasses: Record<string, string> = {
  default: 'aspect-[4/5] max-h-[560px]',
  tall: 'aspect-[3/5] max-h-[720px] max-[900px]:aspect-[4/5] max-[900px]:max-h-[520px]',
  wide: 'aspect-[6/5] max-h-[460px] max-[900px]:aspect-[4/5] max-[900px]:max-h-[520px]',
}

const mediaFilterClasses: Record<string, string> = {
  none: '',
  soft: 'brightness-[0.96] saturate-[0.88] contrast-[0.96]',
  warm: 'sepia-[0.16] saturate-[1.05] contrast-[0.98] brightness-[0.98]',
  rich: 'saturate-[1.12] contrast-[1.08] brightness-[0.82]',
  mono: 'grayscale-[1] contrast-[1.02] brightness-[0.96]',
}

export default function CoffeesCategoriesBlock({block}: {block: CoffeesCategoriesBlockType}) {
  const mediaFilterClass = mediaFilterClasses[block.mediaFilter || 'none'] || mediaFilterClasses.none

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text">
      <div className="flex flex-col gap-[clamp(56px,9vh,100px)]">
        {block.industries?.map((industry, index) => {
          const video = (industry as {video?: IndustryVideo}).video
          const hasMedia = Boolean(video?.asset?._ref || industry.image?.asset?._ref)

          return (
            <article
              key={industry._key ?? `${industry.number}-${index}`}
              className="grid gap-[clamp(40px,6vw,100px)] min-[901px]:grid-cols-2 min-[901px]:items-center"
            >
              <div
                className={[
                  'relative w-full overflow-hidden rounded-[4px]',
                  toneClasses[industry.tone || 'leaf'] || toneClasses.leaf,
                  sizeClasses[industry.size || 'default'] || sizeClasses.default,
                  industry.reverse ? 'min-[901px]:order-2' : '',
                ].join(' ')}
              >
                {hasMedia ? (
                  <SanityMedia
                    image={industry.image}
                    video={video}
                    alt={industry.image?.alt || industry.heading || industry.label || ''}
                    className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px]" />
                )}
                <span className="absolute left-4 top-4 rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">
                  {industry.label}
                </span>
                <span className="absolute bottom-4 right-4 font-mono text-xs uppercase tracking-[0.1em] text-biopack-text-muted">
                  {industry.corner}
                </span>
              </div>

              <div className={industry.reverse ? 'min-[901px]:order-1' : ''}>
                <span className="mb-3 block border-b border-biopack-line pb-3 font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
                  {industry.number}
                </span>
                <h2 className="mb-5 whitespace-pre-line font-serif text-[clamp(26px,3.2vw,44px)] font-normal leading-[1.08] tracking-[-0.014em] text-biopack-text">
                  {industry.heading}
                </h2>
                <p className="mb-6 max-w-[50ch] text-base leading-[1.6] text-biopack-text-body">
                  {industry.body}
                </p>

                <ul className="flex flex-col border-t border-biopack-line">
                  {industry.specs?.map((spec, specIndex) => (
                    <li
                      key={spec._key ?? `${spec.label}-${specIndex}`}
                      className="flex items-center justify-between gap-4 border-b border-biopack-line py-3 text-xs"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">
                        {spec.label}
                      </span>
                      <span className="font-mono text-xs tracking-[0.05em] text-biopack-text">
                        {spec.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}