import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactStripBlockType = ExtractPageBuilderType<'contactStripBlock'>

export default function ContactStripBlock({block}: {block: ContactStripBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-10 text-biopack-text-strong">
      <div className="grid gap-y-8 md:grid-cols-2 xl:grid-cols-4 xl:gap-0">
        {block.cards?.map((card, index) => (
          <div
            key={card._key ?? `${card.value}-${index}`}
            className="xl:border-r xl:border-biopack-line xl:px-6 xl:last:border-r-0 xl:first:pl-0 xl:last:pr-0"
          >
            <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
              {card.eyebrow}
            </span>
            <p className="mb-2 break-words font-serif text-[clamp(17px,1.5vw,21px)] leading-[1.2] tracking-[-0.01em] text-biopack-text-strong">
              {card.value}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-biopack-text-muted">
              {card.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}