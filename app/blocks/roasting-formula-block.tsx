import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingMaillardWindowBlockType = ExtractPageBuilderType<'roastingMaillardWindowBlock'>

export default function RoastingMaillardWindowBlock({block}: {block: RoastingMaillardWindowBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(36px,5.5vw,88px)] text-biopack-text">
      <div className="mx-auto max-w-[900px] text-center">
        {block.eyebrow ? (
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <HighlightOnScroll
          as="h2"
          className="mb-7 font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.25] tracking-[-0.01em]"
          fromClassName="opacity-30 text-biopack-text-muted"
          toClassName="opacity-100 text-biopack-text"
        >
          {block.headingPrefix}
          <span>{block.highlight}</span>
          {block.headingSuffix}
        </HighlightOnScroll>
        <div className="mb-4 flex flex-nowrap items-baseline justify-center gap-3 rounded-[8px] border border-biopack-line bg-biopack-bg-muted px-4 py-5 font-serif text-[clamp(13px,3.9vw,28px)] tracking-[-0.01em] text-biopack-text min-[700px]:gap-6 min-[700px]:px-6 min-[700px]:py-7 min-[700px]:text-[clamp(20px,2.4vw,28px)]">
          <span className="whitespace-nowrap">{block.equationLeft}</span>
          <span className="font-mono text-[0.9em] font-medium text-biopack-forest">→</span>
          <span className="whitespace-nowrap">{block.equationRight}</span>
        </div>
        {block.note ? (
          <p className="font-mono text-[11px] tracking-[0.1em] text-biopack-text-muted">{block.note}</p>
        ) : null}
      </div>
    </section>
  )
}