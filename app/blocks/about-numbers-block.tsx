import {AnimatedCount} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutStatsBlockType = ExtractPageBuilderType<'aboutStatsBlock'>

export default function AboutStatsBlock({block}: {block: AboutStatsBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text">
      <div className="grid grid-cols-2 gap-6 min-[801px]:grid-cols-4">
        {block.stats?.map((stat, index) => (
          <div key={stat._key ?? `${stat.value}-${index}`} className="flex flex-col gap-2 border-t border-biopack-line pt-5">
            <span className="font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text">
              <AnimatedCount value={stat.value || ''} suffix={stat.suffix || ''} />
            </span>
            <span className="max-w-[24ch] font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}