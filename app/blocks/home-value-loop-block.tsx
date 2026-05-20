import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeValueLoopBlockType = ExtractPageBuilderType<'homeValueLoopBlock'>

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

export default function HomeValueLoopBlock({block}: {block: HomeValueLoopBlockType}) {
  const steps = block.steps ?? []
  const hasSectionLabels = Boolean(block.sectionLabel || block.sectionLabelSecondary)

  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      {hasSectionLabels ? (
        <div className="mb-8 flex flex-col gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>{block.sectionLabel}</span>
          <span>{block.sectionLabelSecondary}</span>
        </div>
      ) : null}

      <div className="grid gap-[clamp(40px,6vw,80px)] lg:grid-cols-2">
        <div className="text-center lg:text-left">
          {block.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="mt-3 font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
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

        <div className="pt-2">
          {block.lede ? (
            <p className="mb-5 font-serif text-[clamp(20px,1.8vw,28px)] leading-[1.3] tracking-[-0.008em] text-biopack-text">
              {block.lede}
            </p>
          ) : null}

          {block.body ? (
            <p className="mb-8 max-w-[52ch] text-base leading-[1.6] text-biopack-text-body">{block.body}</p>
          ) : null}

          {steps.length ? (
            <div className="border-t border-biopack-line">
              {steps.map((step, index) => (
                <div
                  key={step._key ?? `${step.number}-${index}`}
                  className="flex items-center justify-between gap-4 border-b border-biopack-line py-4"
                >
                  <HighlightOnScroll
                    as="span"
                    className="font-serif text-lg leading-6"
                    fromClassName="opacity-30 text-biopack-text-muted"
                    toClassName="opacity-100 text-biopack-text"
                    delayMs={index * 50}
                  >
                    {step.label}
                  </HighlightOnScroll>
                  <HighlightOnScroll
                    as="span"
                    className="font-mono text-xs uppercase tracking-[0.1em]"
                    fromClassName="opacity-25 text-biopack-text-muted"
                    toClassName="opacity-100 text-biopack-text-muted"
                    delayMs={index * 50 + 60}
                  >
                    {step.number}
                  </HighlightOnScroll>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}