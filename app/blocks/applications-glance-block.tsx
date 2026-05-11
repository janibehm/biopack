import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ApplicationsGlanceBlockType = ExtractPageBuilderType<'applicationsGlanceBlock'>

const toneClasses: Record<string, string> = {
  leaf: 'bg-[radial-gradient(circle_at_top_left,_rgba(248,248,238,0.95),_rgba(194,220,176,0.82)_42%,_rgba(102,133,83,0.98)_100%)]',
  pulp: 'bg-[radial-gradient(circle_at_top_left,_rgba(251,246,238,0.95),_rgba(222,204,167,0.82)_42%,_rgba(142,114,73,0.98)_100%)]',
  fiber: 'bg-[radial-gradient(circle_at_top_left,_rgba(248,248,238,0.95),_rgba(204,219,210,0.84)_42%,_rgba(83,111,95,0.98)_100%)]',
}

export default function ApplicationsGlanceBlock({block}: {block: ApplicationsGlanceBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
        <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
          {block.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="max-w-[10ch] whitespace-pre-line font-serif text-4xl font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
            {block.heading}
          </h2>
        </div>

        {block.cards?.length ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {block.cards.map((card, index) => (
              <ResolvedLink
                key={card._key ?? `${card.title}-${index}`}
                link={card.link}
                className={`group flex h-full flex-col gap-5 transition-transform duration-300 hover:-translate-y-1.5 ${card.featured ? 'lg:-mt-8' : ''}`}
              >
                <div className={`relative aspect-[5/6] overflow-hidden rounded-[4px] text-biopack-forest-strong ${toneClasses[card.tone || 'leaf'] || toneClasses.leaf} ${card.featured ? 'lg:aspect-[3/5]' : ''}`}>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(10,20,14,0.22))] opacity-0 transition group-hover:opacity-100" />
                  <div className="relative h-full">
                    <span className="absolute left-[14px] top-[14px] rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                      {card.label}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-biopack-text-muted">{card.number}</div>
                  <h3 className="font-serif text-2xl font-normal tracking-[-0.01em] text-biopack-text-strong">{card.title}</h3>
                  <p className="max-w-[38ch] text-base leading-6 text-biopack-text-soft">{card.description}</p>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-biopack-forest transition group-hover:translate-x-1">
                    Read the notes
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </ResolvedLink>
            ))}
          </div>
        ) : null}
    </section>
  )
}