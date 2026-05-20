import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactDetailsStripBlockType = ExtractPageBuilderType<'contactDetailsStripBlock'>

export default function ContactDetailsStripBlock({block}: {block: ContactDetailsStripBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-10 text-biopack-text">
      <div className="grid grid-cols-2 gap-0 min-[801px]:grid-cols-4">
        {block.cards?.map((card, index) => (
          <div
            key={card._key ?? `${card.value}-${index}`}
            className="border-biopack-line px-6 [&:not(:nth-child(2n))]:border-r min-[801px]:[&:not(:last-child)]:border-r min-[801px]:[&:nth-child(2n)]:border-r"
          >
            <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
              {card.eyebrow}
            </span>
            <p className="mb-2 break-words font-serif text-[clamp(16px,1.5vw,20px)] leading-[1.2] tracking-[-0.01em] text-biopack-text">
              {card.value}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-biopack-text-muted">
              {card.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}