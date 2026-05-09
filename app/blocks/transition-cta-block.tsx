import {BlockContainer, BlockWrapper} from '@/app/blocks/BlockLayout'
import ResolvedLink from '@/app/components/ResolvedLink'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type TransitionCtaBlockType = ExtractPageBuilderType<'transitionCtaBlock'>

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

export default function TransitionCtaBlock({block}: {block: TransitionCtaBlockType}) {
  return (
    <BlockWrapper className="bg-biopack-bg-accent text-biopack-text-strong">
      <BlockContainer className="biopack-cta-gradient relative overflow-hidden rounded-[2.5rem] border border-biopack-line-strong px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="absolute inset-y-[-10%] right-[-8%] w-[45%] rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.55),_rgba(255,255,255,0)_68%)]" />
        <div className="relative max-w-4xl">
          {block.eyebrow ? (
            <p className="text-[11px] uppercase tracking-[0.24em] text-biopack-text-soft">{block.eyebrow}</p>
          ) : null}

          <h2 className="mt-4 max-w-[12ch] text-4xl font-medium leading-[0.94] tracking-[-0.05em] text-biopack-text-strong sm:text-5xl lg:text-6xl">
            {(block.heading || '').split('\n').map((line, index) => (
              <span key={`${line}-${index}`} className="block">
                {renderHighlightedLine(line, block.emphasis)}
              </span>
            ))}
          </h2>

          {block.body ? (
            <p className="mt-6 max-w-2xl text-base leading-7 text-biopack-text-soft sm:text-lg">
              <span className="mr-2 inline-flex items-baseline gap-1 rounded-full border border-biopack-line-strong bg-white/55 px-3 py-1 text-sm font-medium text-biopack-forest">
                <span>{block.statValue}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-biopack-text-soft">{block.statLabel}</span>
              </span>
              {block.body}
            </p>
          ) : null}

          {block.button?.buttonText ? (
            <div className="mt-8">
              <ResolvedLink
                link={block.button.link}
                className="inline-flex items-center justify-center rounded-full bg-biopack-forest px-6 py-3 text-sm font-medium text-white transition hover:bg-biopack-forest-strong"
              >
                {block.button.buttonText}
              </ResolvedLink>
            </div>
          ) : null}
        </div>
      </BlockContainer>
    </BlockWrapper>
  )
}