import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type HomeHeroBlockType = ExtractPageBuilderType<'homeHeroBlock'>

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

export default function HomeHeroBlock({block}: {block: HomeHeroBlockType}) {
  const marqueeItems = block.marqueeItems?.length
    ? [...block.marqueeItems, ...block.marqueeItems]
    : []

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-16 pt-[110px] text-biopack-text-strong">
        <div className="mb-[clamp(36px,5vh,64px)] flex flex-col gap-3 border-b border-biopack-line pb-[18px] font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-forest-soft sm:flex-row sm:items-center sm:justify-between">
          <span>{block.eyebrowLeft}</span>
          <span>{block.eyebrowRight}</span>
        </div>

        <div className="grid flex-1 gap-[clamp(40px,6vw,100px)] lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <h1 className="mb-6 max-w-[11ch] font-serif text-5xl font-normal leading-[0.96] tracking-[-0.022em] text-biopack-text-strong sm:text-6xl lg:text-[clamp(48px,7vw,112px)]">
              {(block.heading || '').split('\n').map((line, index) => (
                <span key={`${line}-${index}`} className="block">
                  {renderHighlightedLine(line, block.emphasis)}
                </span>
              ))}
            </h1>

            {block.subheading ? (
              <p className="mb-7 max-w-[48ch] text-[clamp(15px,1.1vw,17px)] leading-[1.55] text-biopack-text-body">
                {block.subheading}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-3">
              {block.primaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.primaryButton.link}
                  className="inline-flex items-center justify-center rounded-full bg-biopack-forest px-6 py-3 text-sm font-medium text-white transition hover:bg-biopack-forest-strong"
                >
                  {block.primaryButton.buttonText}
                </ResolvedLink>
              ) : null}

              {block.secondaryButton?.buttonText ? (
                <ResolvedLink
                  link={block.secondaryButton.link}
                  className="inline-flex items-center justify-center rounded-full border border-biopack-forest px-6 py-3 text-sm font-medium text-biopack-forest transition hover:bg-biopack-bg-accent"
                >
                  {block.secondaryButton.buttonText}
                </ResolvedLink>
              ) : null}
            </div>
          </div>

          <aside className="flex flex-col gap-5">
            <div className="relative aspect-[4/5] w-full max-h-[540px] overflow-hidden rounded-[4px] border border-biopack-line bg-[radial-gradient(circle_at_top_left,_rgba(248,245,236,0.94),_rgba(205,223,188,0.76)_45%,_rgba(90,122,88,0.95)_100%)] text-biopack-forest-strong">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),transparent_48%,rgba(20,40,24,0.16))]" />
              <div className="relative h-full">
                <span className="absolute left-[14px] top-[14px] rounded-[2px] border border-biopack-line bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted">
                  {block.materialLabel}
                </span>
                <span className="absolute bottom-[14px] right-[14px] font-mono text-[10px] uppercase tracking-[0.1em] text-biopack-text-muted">
                  {block.materialCode}
                </span>
              </div>
            </div>

            {block.specs?.length ? (
              <div className="flex flex-col gap-[10px] border-t border-biopack-line pt-4">
                {block.specs.map((spec, index) => (
                  <div
                    key={spec._key ?? `${spec.label}-${index}`}
                    className="flex items-center justify-between gap-4 font-mono text-xs tracking-[0.06em]"
                  >
                    <span className="uppercase text-biopack-text-muted">{spec.label}</span>
                    <span className="text-biopack-text-strong">{spec.value}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </aside>
        </div>

        {marqueeItems.length ? (
          <div className="relative mt-[clamp(40px,7vh,72px)] overflow-hidden border-y border-biopack-line py-[18px]">
            <div className="animate-carousel flex min-w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-body">
              {marqueeItems.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        ) : null}
    </section>
  )
}