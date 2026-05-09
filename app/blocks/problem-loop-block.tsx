import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ProblemLoopBlockType = ExtractPageBuilderType<'problemLoopBlock'>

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

export default function ProblemLoopBlock({block}: {block: ProblemLoopBlockType}) {
  const steps = block.steps ?? []

  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
        <div className="flex flex-col gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-soft sm:flex-row sm:items-center sm:justify-between">
          <span>{block.sectionLabel}</span>
          <span>{block.sectionLabelSecondary}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            {block.eyebrow ? (
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
            ) : null}
            <h2 className="mt-3 max-w-[12ch] font-serif text-4xl font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h2>
          </div>

          <div className="space-y-6 border-t border-biopack-line pt-6 lg:border-t-0 lg:pt-2">
            {block.lede ? (
              <p className="max-w-xl font-serif text-2xl leading-[1.22] tracking-[-0.02em] text-biopack-forest sm:text-3xl">
                {block.lede}
              </p>
            ) : null}

            {block.body ? (
              <p className="max-w-2xl text-base leading-7 text-biopack-text-soft">{block.body}</p>
            ) : null}

            {steps.length ? (
              <div className="flex flex-wrap items-center gap-3 border-t border-biopack-line pt-6">
                {steps.map((step, index) => (
                  <div key={step._key ?? `${step.number}-${index}`} className="contents">
                    <div className="min-w-[110px] border border-biopack-line bg-biopack-bg px-[18px] py-[14px] text-xs leading-[1.3]">
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-biopack-text-muted">{step.number}</div>
                      <div className="mt-2 text-sm leading-5 text-biopack-forest">{step.label}</div>
                    </div>
                    {index < steps.length - 1 ? (
                      <span className="font-mono text-lg text-biopack-text-muted">-&gt;</span>
                    ) : (
                      <span className="font-mono text-2xl text-biopack-sage">*</span>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
    </section>
  )
}