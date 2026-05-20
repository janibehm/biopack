import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutGrowthTimelineBlockType = ExtractPageBuilderType<'aboutGrowthTimelineBlock'>

function renderHighlightedLine(text: string, emphasis?: string | null) {
  if (!emphasis) {
    return text
  }

  const index = text.toLowerCase().indexOf(emphasis.toLowerCase())

  if (index === -1) {
    return text
  }

  return (
    <>
      {text.slice(0, index)}
      <span className="font-serif italic">{text.slice(index, index + emphasis.length)}</span>
      {text.slice(index + emphasis.length)}
    </>
  )
}

function renderMarkedText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={`${part}-${index}`} className="font-serif italic text-biopack-text">
          {part.slice(1, -1)}
        </em>
      )
    }

    return part
  })
}

export default function AboutGrowthTimelineBlock({block}: {block: AboutGrowthTimelineBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] text-center min-[801px]:grid-cols-[1fr_2fr] min-[801px]:text-left">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {(block.heading || '').split('\n').map((line, index) => (
            <HighlightOnScroll
              key={`${line}-${index}`}
              as="span"
              className="block"
              fromClassName="opacity-30 text-biopack-text-muted"
              toClassName="opacity-100 text-biopack-text"
              delayMs={index * 180}
            >
              {renderHighlightedLine(line, block.emphasis)}
            </HighlightOnScroll>
          ))}
        </h2>
      </div>

      <div className="flex flex-col border-t border-biopack-line">
        {block.events?.map((event, index) => (
          <div
            key={event._key ?? `${event.year}-${index}`}
            className="flex flex-col gap-2 border-b border-biopack-line py-5 sm:grid sm:grid-cols-[100px_32px_1fr] sm:items-start sm:gap-6"
          >
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-biopack-text-muted sm:pt-1">{event.year}</span>
            <span
              className={[
                'hidden h-3 w-3 rounded-full sm:mt-2 sm:block',
                event.dotTone === 'active'
                  ? 'bg-biopack-forest ring-4 ring-biopack-sage/30'
                  : event.dotTone === 'future'
                    ? 'border border-dashed border-biopack-text-muted bg-transparent'
                    : 'bg-biopack-text-muted',
              ].join(' ')}
            />
            <div>
              <h4 className="mb-1 font-serif text-[20px] leading-[1.18] tracking-[-0.008em] text-biopack-text">{event.title}</h4>
              <p className="max-w-[60ch] text-base leading-[1.6] text-biopack-text-body">{renderMarkedText(event.body || '')}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}