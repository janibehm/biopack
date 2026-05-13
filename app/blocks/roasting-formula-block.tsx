import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingMaillardWindowBlockType = ExtractPageBuilderType<'roastingMaillardWindowBlock'>

export default function RoastingMaillardWindowBlock({block}: {block: RoastingMaillardWindowBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(112px,18vh,200px)] text-biopack-text">
      <div className="mx-auto max-w-[900px] text-center">
        {block.eyebrow ? (
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="mb-9 font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.25] tracking-[-0.01em] text-biopack-text">
          {block.headingPrefix}
          <span className="bg-[linear-gradient(transparent_65%,var(--biopack-wheat-soft)_65%)] px-1">
            {block.highlight}
          </span>
          {block.headingSuffix}
        </h2>
        <div className="mb-5 flex flex-wrap items-baseline justify-center gap-6 rounded-[8px] border border-biopack-line bg-biopack-bg-muted px-6 py-8 font-serif text-[clamp(20px,2.4vw,28px)] tracking-[-0.01em] text-biopack-text">
          <span>{block.equationLeft}</span>
          <span className="font-mono text-[0.9em] font-medium text-biopack-forest">→</span>
          <span>{block.equationRight}</span>
        </div>
        {block.note ? (
          <p className="font-mono text-[11px] tracking-[0.1em] text-biopack-text-muted">{block.note}</p>
        ) : null}
      </div>
    </section>
  )
}