import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutPillarsBlockType = ExtractPageBuilderType<'aboutPillarsBlock'>

export default function AboutPillarsBlock({block}: {block: AboutPillarsBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="grid border-t border-biopack-line md:grid-cols-2">
        {block.pillars?.map((pillar, index) => (
          <article
            key={pillar._key ?? `${pillar.number}-${index}`}
            className="border-b border-biopack-line px-7 py-7 md:[&:nth-child(2n+1)]:border-r"
          >
            <span className="mb-[14px] block font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
              {pillar.number}
            </span>
            <h3 className="mb-3 font-serif text-[clamp(20px,2vw,28px)] font-normal leading-[1.2] tracking-[-0.01em] text-biopack-text-strong">
              {pillar.heading}
            </h3>
            <p className="max-w-[50ch] text-sm leading-[1.6] text-biopack-text-body">{pillar.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}