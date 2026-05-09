import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutNumbersBlockType = ExtractPageBuilderType<'aboutNumbersBlock'>

export default function AboutNumbersBlock({block}: {block: AboutNumbersBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {block.stats?.map((stat, index) => (
          <div key={stat._key ?? `${stat.value}-${index}`} className="flex flex-col gap-3">
            <span className="font-serif text-[clamp(36px,4.4vw,60px)] leading-none tracking-[-0.018em] text-biopack-text-strong">
              {stat.value}
              <span>{stat.suffix}</span>
            </span>
            <span className="max-w-[24ch] text-sm leading-[1.5] text-biopack-text-body">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}