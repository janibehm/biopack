import {BlockContainer, BlockWrapper} from '@/app/blocks/BlockLayout'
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
    <BlockWrapper className="bg-biopack-bg-soft text-biopack-text-strong">
      <BlockContainer className="space-y-10">
        <div className="space-y-3">
          {block.eyebrow ? (
            <p className="text-[11px] uppercase tracking-[0.24em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
          <h2 className="max-w-[10ch] whitespace-pre-line text-4xl font-medium leading-[0.96] tracking-[-0.05em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
            {block.heading}
          </h2>
        </div>

        {block.cards?.length ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {block.cards.map((card, index) => (
              <ResolvedLink
                key={card._key ?? `${card.title}-${index}`}
                link={card.link}
                className={`group flex h-full flex-col gap-5 ${card.featured ? 'lg:-mt-8' : ''}`}
              >
                <div className={`relative aspect-[5/6] overflow-hidden rounded-[2rem] border border-biopack-line p-5 text-biopack-forest-strong ${toneClasses[card.tone || 'leaf'] || toneClasses.leaf}`}>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(10,20,14,0.22))] opacity-0 transition group-hover:opacity-100" />
                  <div className="relative flex h-full items-end">
                    <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white backdrop-blur-sm">
                      {card.label}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-biopack-text-muted">{card.number}</div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-biopack-text-strong">{card.title}</h3>
                  <p className="max-w-sm text-sm leading-6 text-biopack-text-soft">{card.description}</p>
                  <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-biopack-forest transition group-hover:translate-x-1">
                    More
                    <span aria-hidden="true">-&gt;</span>
                  </span>
                </div>
              </ResolvedLink>
            ))}
          </div>
        ) : null}
      </BlockContainer>
    </BlockWrapper>
  )
}