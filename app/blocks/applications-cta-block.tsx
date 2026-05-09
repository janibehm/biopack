import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ApplicationsCtaBlockType = ExtractPageBuilderType<'applicationsCtaBlock'>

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

export default function ApplicationsCtaBlock({block}: {block: ApplicationsCtaBlockType}) {
  return (
    <section className="relative w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(80px,12vh,140px)] text-biopack-text-strong">
      <div className="absolute inset-y-[-10%] left-1/2 right-[-10%] z-0 opacity-45 bg-[radial-gradient(ellipse_at_30%_40%,rgba(244,240,232,0.6)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,rgba(217,188,142,0.65)_0_25%,transparent_70%),linear-gradient(140deg,rgba(224,217,202,1),rgba(201,168,118,1))]" />
      <div className="relative z-10 max-w-[20ch]">
        {block.eyebrow ? (
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}

        <h2 className="mb-12 font-serif text-[clamp(48px,7vw,112px)] font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text-strong">
          {(block.heading || '').split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {renderHighlightedLine(line, block.emphasis)}
            </span>
          ))}
        </h2>

        {block.body ? (
          <p className="mb-12 max-w-[42ch] text-base leading-[1.65] text-biopack-text-body">{block.body}</p>
        ) : null}

        {block.button?.buttonText ? (
          <ResolvedLink
            link={block.button.link}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-biopack-text px-7 py-[18px] text-sm text-biopack-bg transition hover:bg-biopack-forest"
          >
            <span>{block.button.buttonText}</span>
            <span aria-hidden="true">↗</span>
          </ResolvedLink>
        ) : null}
      </div>
    </section>
  )
}