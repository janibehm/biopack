import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutHeroBlockType = ExtractPageBuilderType<'aboutHeroBlock'>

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
        <em key={`${part}-${index}`} className="font-serif italic [font-size:1.1em]">
          {part.slice(1, -1)}
        </em>
      )
    }

    return <span key={`${part}-${index}`}>{part}</span>
  })
}

export default function AboutHeroBlock({block}: {block: AboutHeroBlockType}) {
  return (
    <section className="w-full overflow-hidden border-b border-biopack-line bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-16 pt-[112px] text-biopack-text">
      <div className="mb-[clamp(36px,5vh,60px)] flex flex-wrap items-center justify-between gap-3 border-b border-biopack-line pb-[20px] font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
        <span>{block.eyebrowLeft}</span>
        <span>{block.eyebrowRight}</span>
      </div>

      <div className="grid gap-[clamp(40px,6vw,100px)] min-[901px]:grid-cols-[1.5fr_1fr] min-[901px]:items-end">
        <h1 className="font-serif text-[clamp(48px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text">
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
        </h1>

        {block.subheading ? (
          <p className="max-w-[52ch] text-base leading-[1.55] text-biopack-text-body">
            {renderMarkedText(block.subheading)}
          </p>
        ) : null}
      </div>
    </section>
  )
}