import {AnimatedCount, HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeProofStatsBlockType = ExtractPageBuilderType<'homeProofStatsBlock'>

export default function HomeProofStatsBlock({block}: {block: HomeProofStatsBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(28px,7vw,110px)] text-biopack-text">
        {block.eyebrow || block.lede ? (
          <div className="mb-16 grid items-start gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
            {block.eyebrow ? (
              <HighlightOnScroll
                as="p"
                className="font-mono text-[11px] uppercase tracking-[0.18em]"
                fromClassName="opacity-25 text-biopack-text-muted"
                toClassName="opacity-100 text-biopack-text-muted"
              >
                {block.eyebrow}
              </HighlightOnScroll>
            ) : <span aria-hidden="true" />}
            {block.lede ? (
              <HighlightOnScroll
                as="p"
                className="max-w-[36ch] font-serif text-[clamp(28px,3vw,48px)] font-normal leading-[1.12] tracking-[-0.018em]"
                fromClassName="opacity-30 text-biopack-text-muted"
                toClassName="opacity-100 text-biopack-text"
                delayMs={90}
              >
                {block.lede}
              </HighlightOnScroll>
            ) : null}
          </div>
        ) : null}

        {block.stats?.length ? (
          <div className="mb-16 grid grid-cols-2 gap-6 min-[901px]:grid-cols-4">
            {block.stats.map((stat, index) => (
              <div
                key={stat._key ?? `${stat.value}-${index}`}
                className="flex flex-col gap-2 border-t border-biopack-line pt-[18px]"
              >
                <div className="font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text">
                  <AnimatedCount value={stat.value || ''} suffix={stat.suffix || ''} />
                </div>
                <HighlightOnScroll
                  as="p"
                  className="max-w-[24ch] font-mono text-[11px] uppercase tracking-[0.15em]"
                  fromClassName="opacity-25 text-biopack-text-muted"
                  toClassName="opacity-100 text-biopack-text-muted"
                  delayMs={index * 70}
                >
                  {stat.label}
                </HighlightOnScroll>
              </div>
            ))}
          </div>
        ) : null}

        {block.certifications?.length ? (
          <div className="grid border-t border-biopack-line md:grid-cols-2 xl:grid-cols-3">
            {block.certifications.map((certification, index) => (
              <div
                key={certification._key ?? `${certification.title}-${index}`}
                className="flex items-center justify-between gap-4 border-b border-biopack-line bg-biopack-bg-muted px-5 py-4 md:border-r xl:[&:nth-child(3n)]:border-r-0 md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
              >
                <HighlightOnScroll
                  as="span"
                  className="font-serif text-lg leading-6"
                  fromClassName="opacity-30 text-biopack-text-muted"
                  toClassName="opacity-100 text-biopack-text"
                  delayMs={index * 50}
                >
                  {certification.title}
                </HighlightOnScroll>
                <HighlightOnScroll
                  as="span"
                  className="font-mono text-xs uppercase tracking-[0.1em]"
                  fromClassName="opacity-25 text-biopack-text-muted"
                  toClassName="opacity-100 text-biopack-text-muted"
                  delayMs={index * 50 + 60}
                >
                  {certification.detail}
                </HighlightOnScroll>
              </div>
            ))}
          </div>
        ) : null}
    </section>
  )
}