import {AnimatedCount} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingMetricsStripBlockType = ExtractPageBuilderType<'roastingMetricsStripBlock'>

export default function RoastingMetricsStripBlock({block}: {block: RoastingMetricsStripBlockType}) {
  return (
    <section className="grid w-full grid-cols-2 gap-0 border-b border-biopack-line bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-[clamp(20px,4vw,64px)] pt-[clamp(16px,3vw,48px)] text-biopack-text min-[801px]:grid-cols-4">
      {block.specs?.map((spec, index) => (
        <article
          key={spec._key ?? `${spec.eyebrow}-${index}`}
          className="border-biopack-line px-6 min-[801px]:px-8 [&:not(:nth-child(2n))]:border-r min-[801px]:[&:not(:last-child)]:border-r min-[801px]:[&:nth-child(2n)]:border-r"
        >
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
            {spec.eyebrow}
          </span>
          <span className="my-3 block font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text">
            <AnimatedCount value={spec.value || ''} suffix={spec.suffix || ''} />
          </span>
          <p className="max-w-[30ch] text-xs leading-[1.5] text-biopack-text-body">
            {spec.description}
          </p>
        </article>
      ))}
    </section>
  )
}