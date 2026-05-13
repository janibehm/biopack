'use client'

import {useEffect, useRef, useState} from 'react'

import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutRoasteryTeamBlockType = ExtractPageBuilderType<'aboutRoasteryTeamBlock'>
type AboutTeamVideo = Parameters<typeof SanityMedia>[0]['video']
type AboutTeamMember = NonNullable<AboutRoasteryTeamBlockType['members']>[number]
type CarouselMember = AboutTeamMember & {isPlaceholder?: boolean}

const minimumCarouselCards = 6
const autoScrollPxPerSecond = 32
const carouselGapPx = 24

const placeholderMembers: CarouselMember[] = [
  {
    _key: 'about-team-placeholder-01',
    label: 'Placeholder frame',
    name: 'Placeholder card',
    role: 'Add another roastery scene, process still, or coffee ritual note here when you want more cards in the loop.',
    tone: 'leaf',
    isPlaceholder: true,
  },
  {
    _key: 'about-team-placeholder-02',
    label: 'Placeholder frame',
    name: 'Placeholder card',
    role: 'Use this slot for another crop detail, bench moment, or packaging view when the carousel needs more rhythm.',
    tone: 'fiber',
    isPlaceholder: true,
  },
  {
    _key: 'about-team-placeholder-03',
    label: 'Placeholder frame',
    name: 'Placeholder card',
    role: 'Drop in another portrait, machine close-up, or roasting texture here to extend the carousel without redesigning the block.',
    tone: 'pulp',
    isPlaceholder: true,
  },
]

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,var(--biopack-sage-soft)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,var(--biopack-wheat)_0%,transparent_60%),radial-gradient(circle_at_50%_50%,var(--biopack-forest)_0%,var(--biopack-forest-soft)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
}

function buildCarouselMembers(members?: AboutRoasteryTeamBlockType['members']): CarouselMember[] {
  const existingMembers = (members || []).filter(Boolean) as CarouselMember[]
  const placeholderCount = Math.max(0, minimumCarouselCards - existingMembers.length)

  return [...existingMembers, ...placeholderMembers.slice(0, placeholderCount)]
}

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

export default function AboutRoasteryTeamBlock({block}: {block: AboutRoasteryTeamBlockType}) {
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const [desktopCardWidth, setDesktopCardWidth] = useState<number | null>(null)
  const carouselMembers = buildCarouselMembers(block.members)
  const loopedMembers = [...carouselMembers, ...carouselMembers]

  useEffect(() => {
    const viewport = viewportRef.current

    if (!viewport) {
      return
    }

    const updateCardWidth = () => {
      if (window.innerWidth < 901) {
        setDesktopCardWidth(null)
        return
      }

      setDesktopCardWidth((viewport.clientWidth - carouselGapPx * 3) / 4)
    }

    updateCardWidth()

    const resizeObserver = new ResizeObserver(() => {
      updateCardWidth()
    })

    resizeObserver.observe(viewport)
    window.addEventListener('resize', updateCardWidth)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', updateCardWidth)
    }
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current

    if (!viewport || carouselMembers.length === 0) {
      return
    }

    const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let animationFrameId = 0
    let lastTimestamp = 0

    const step = (timestamp: number) => {
      const activeViewport = viewportRef.current

      if (!activeViewport) {
        return
      }

      if (lastTimestamp === 0) {
        lastTimestamp = timestamp
      }

      const halfWidth = activeViewport.scrollWidth / 2

      if (activeViewport.scrollLeft >= halfWidth) {
        activeViewport.scrollLeft -= halfWidth
      } else if (activeViewport.scrollLeft < 0) {
        activeViewport.scrollLeft += halfWidth
      }

      if (!isPaused && !reduceMotionQuery.matches) {
        const delta = timestamp - lastTimestamp
        activeViewport.scrollLeft += (autoScrollPxPerSecond * delta) / 1000
      }

      lastTimestamp = timestamp
      animationFrameId = window.requestAnimationFrame(step)
    }

    animationFrameId = window.requestAnimationFrame(step)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
    }
  }, [carouselMembers.length, isPaused])

  const scrollByCard = (direction: -1 | 1) => {
    const viewport = viewportRef.current

    if (!viewport) {
      return
    }

    const firstCard = viewport.querySelector('[data-about-team-card="true"]') as HTMLElement | null
    const cardWidth = firstCard?.offsetWidth || 320
    const halfWidth = viewport.scrollWidth / 2
    const scrollStep = cardWidth + carouselGapPx

    if (direction < 0 && viewport.scrollLeft <= scrollStep) {
      viewport.scrollLeft += halfWidth
    } else if (direction > 0 && viewport.scrollLeft >= halfWidth - scrollStep) {
      viewport.scrollLeft -= halfWidth
    }

    viewport.scrollBy({left: direction * scrollStep, behavior: 'smooth'})
  }

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] pb-[clamp(64px,9vh,110px)] pt-[clamp(112px,14vh,160px)] text-biopack-text">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] min-[801px]:grid-cols-[1fr_2fr_auto]">
        <div>
          {block.eyebrow ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
          ) : null}
        </div>
        <h2 className="font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {(block.heading || '').split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {renderHighlightedLine(line, block.emphasis)}
            </span>
          ))}
        </h2>
        <div className="flex items-center gap-3 min-[801px]:justify-self-end">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-biopack-line bg-biopack-bg text-biopack-text transition hover:border-biopack-forest hover:text-biopack-forest"
            aria-label="Scroll carousel left"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-biopack-line bg-biopack-bg text-biopack-text transition hover:border-biopack-forest hover:text-biopack-forest"
            aria-label="Scroll carousel right"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div className="flex w-max gap-6 pr-6 min-[901px]:pr-0">
          {loopedMembers.map((member, index) => {
          const video = (member as {video?: AboutTeamVideo}).video
          const hasMedia = Boolean(video?.asset?._ref || member.image?.asset?._ref)

          return (
              <article
                key={`${member._key ?? member.name ?? 'about-team-card'}-${index}`}
                data-about-team-card="true"
                className="flex w-[min(74vw,320px)] shrink-0 flex-col gap-4"
                style={desktopCardWidth ? {width: `${desktopCardWidth}px`} : undefined}
              >
                <div className={['relative aspect-[4/5] w-full overflow-hidden rounded-[4px]', toneClasses[member.tone || 'leaf'] || toneClasses.leaf].join(' ')}>
                  {hasMedia ? (
                    <SanityMedia
                      image={member.image}
                      video={video}
                      alt={member.image?.alt || member.name || member.label || ''}
                      className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-end bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px] p-4">
                      <span className="rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_88%,transparent)] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">
                        Placeholder image
                      </span>
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">
                    {member.label}
                  </span>
                </div>
                <h4 className="font-serif text-[20px] leading-[1.15] tracking-[-0.008em] text-biopack-text">{member.name}</h4>
                <p className="font-mono text-xs tracking-[0.12em] text-biopack-text-muted">{member.role}</p>
              </article>
          )
          })}
        </div>
      </div>
    </section>
  )
}