import {ExtractPageBuilderType} from '@/sanity/lib/types'

type OriginsHarvestTrackerBlockType = ExtractPageBuilderType<'originsHarvestTrackerBlock'>

const stageClasses: Record<string, string> = {
  lab: 'border-biopack-line-strong bg-biopack-bg text-biopack-text-body',
  pilot: 'border-transparent bg-[color:color-mix(in_oklch,var(--biopack-sage)_25%,var(--biopack-bg))] text-biopack-forest',
  scale: 'border-transparent bg-biopack-forest text-biopack-bg',
}

export default function OriginsHarvestTrackerBlock({block}: {block: OriginsHarvestTrackerBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
      <div className="mb-6 flex flex-col gap-3 border-b border-biopack-line pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>{block.labelLeft}</span>
        <span>{block.labelRight}</span>
      </div>

      {block.programs?.length ? (
        <div className="flex flex-col border-t border-biopack-line">
          {block.programs.map((program, index) => (
            <div
              key={program._key ?? `${program.code}-${index}`}
              className="grid gap-4 border-b border-biopack-line py-5 transition-colors hover:bg-biopack-bg-accent md:grid-cols-[60px_minmax(0,1.4fr)_92px_1fr_60px] md:items-center md:gap-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
                {program.code}
              </span>

              <div>
                <h3 className="mb-2 font-serif text-[clamp(20px,2vw,28px)] font-normal leading-[1.2] tracking-[-0.01em] text-biopack-text">
                  {program.title}
                </h3>
                <p className="max-w-[50ch] text-xs leading-[1.55] text-biopack-text-body">
                  {program.description}
                </p>
              </div>

              <span
                className={[
                  'inline-flex w-fit items-center justify-center rounded-full border px-3 py-2 font-mono text-xs uppercase tracking-[0.15em]',
                  stageClasses[program.stageTone || 'lab'] || stageClasses.lab,
                ].join(' ')}
              >
                {program.stage}
              </span>

              <div className="hidden h-1 overflow-hidden rounded-[2px] bg-biopack-line md:block">
                <i
                  className="block h-full rounded-[2px] bg-biopack-forest"
                  style={{width: `${program.progress ?? 0}%`}}
                />
              </div>

              <span className="hidden font-mono text-xs tracking-[0.05em] text-biopack-text-body md:block md:text-right">
                {program.progress}%
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}