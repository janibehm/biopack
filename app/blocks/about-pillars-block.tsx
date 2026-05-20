import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutPrinciplesGridBlockType = ExtractPageBuilderType<'aboutPrinciplesGridBlock'>

export default function AboutPrinciplesGridBlock({block}: {block: AboutPrinciplesGridBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      <div className="grid grid-cols-1 border-t border-biopack-line min-[801px]:grid-cols-2">
        {block.pillars?.map((pillar, index) => (
          <article
            key={pillar._key ?? `${pillar.number}-${index}`}
            className="border-b border-biopack-line px-7 py-7 min-[801px]:[&:nth-child(2n+1)]:border-r"
          >
            <span className="mb-4 block font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
              {pillar.number}
            </span>
            <h3 className="mb-3 font-serif text-[clamp(20px,2vw,28px)] font-normal leading-[1.2] tracking-[-0.01em] text-biopack-text">
              {pillar.heading}
            </h3>
            <p className="max-w-[50ch] text-base leading-[1.6] text-biopack-text-body">{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}