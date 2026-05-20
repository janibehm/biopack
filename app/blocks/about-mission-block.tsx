import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutMissionStatementBlockType = ExtractPageBuilderType<'aboutMissionStatementBlock'>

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

export default function AboutMissionStatementBlock({block}: {block: AboutMissionStatementBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(28px,6vw,96px)] text-biopack-text">
      <div className="grid gap-[clamp(40px,6vw,100px)] min-[901px]:grid-cols-[1.4fr_1fr] min-[901px]:items-end">
        <div className="text-center">
          {block.eyebrow ? (
            <span className="mb-4 block font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
              {block.eyebrow}
            </span>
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

        {block.body ? (
          <p className="max-w-[38ch] font-serif text-[clamp(20px,1.8vw,24px)] leading-[1.4] tracking-[-0.008em] text-biopack-text-body">
            {renderMarkedText(block.body)}
          </p>
        ) : null}
      </div>
    </section>
  )
}