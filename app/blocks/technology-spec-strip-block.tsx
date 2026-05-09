import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TechnologySpecStripBlockType = ExtractPageBuilderType<'technologySpecStripBlock'>

export default function TechnologySpecStripBlock({block}: {block: TechnologySpecStripBlockType}) {
  return (
    <section className="grid w-full grid-cols-1 gap-0 border-b border-biopack-line bg-biopack-bg px-[clamp(20px,4vw,64px)] py-10 text-biopack-text-strong sm:grid-cols-2 xl:grid-cols-4">
      {block.specs?.map((spec, index) => (
        <article
          key={spec._key ?? `${spec.eyebrow}-${index}`}
          className="border-biopack-line px-0 py-4 xl:px-8 xl:py-0 xl:[&:not(:last-child)]:border-r"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
            {spec.eyebrow}
          </span>
          <span className="my-3 block font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text-strong">
            {spec.value}
            <span>{spec.suffix}</span>
          </span>
          <p className="max-w-[30ch] text-[13px] leading-[1.5] text-biopack-text-body">
            {spec.description}
          </p>
        </article>
      ))}
    </section>
  )
}