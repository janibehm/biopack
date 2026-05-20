 'use client'

import {useEffect, useRef, useState} from 'react'
import SanityMedia from '@/app/components/SanityMedia'
import {resolveMediaFilterClass} from '@/app/lib/mediaFilter'
import {ExtractPageBuilderType} from '@/sanity/lib/types'
import type {CSSProperties} from 'react'

type AboutRoasteryTeamBlockType = ExtractPageBuilderType<'aboutRoasteryTeamBlock'>
type AboutTeamVideo = Parameters<typeof SanityMedia>[0]['video']

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,var(--biopack-sage-soft)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,var(--biopack-wheat)_0%,transparent_60%),radial-gradient(circle_at_50%_50%,var(--biopack-forest)_0%,var(--biopack-forest-soft)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,color-mix(in_oklch,var(--biopack-wheat)_70%,transparent)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,color-mix(in_oklch,var(--biopack-wheat)_60%,transparent)_0_1px,transparent_1px_8px),linear-gradient(160deg,var(--biopack-wheat-soft),var(--biopack-wheat))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,var(--biopack-sage-soft)_0%,transparent_50%),linear-gradient(180deg,var(--biopack-sage)_0%,var(--biopack-forest)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,color-mix(in_oklch,var(--biopack-bg)_50%,transparent)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,color-mix(in_oklch,var(--biopack-wheat-soft)_60%,transparent)_0_25%,transparent_70%),linear-gradient(140deg,var(--biopack-bg-muted),var(--biopack-wheat))]',
}

export default function AboutRoasteryTeamBlock({block}: {block: AboutRoasteryTeamBlockType}) {
  const mediaFilterClass = resolveMediaFilterClass(block.mediaFilter)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const [headingRevealed, setHeadingRevealed] = useState(false)
  const headingGroups: {phrases: string[]}[] = [
    {phrases: ['The bench,']},
    {phrases: ['the drum,', 'the bowls.']},
  ]
  let phraseIndex = 0

  useEffect(() => {
    const element = headingRef.current

    if (!element) {
      return
    }

    let frameId = 0

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frameId = window.requestAnimationFrame(() => {
              setHeadingRevealed(true)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -10% 0px',
      },
    )

    observer.observe(element)

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }

      observer.disconnect()
    }
  }, [])

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(24px,5.5vw,88px)] text-biopack-text">
      <div className="mb-10 grid items-end gap-[clamp(16px,2vw,32px)] min-[801px]:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="justify-self-center text-center font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted min-[801px]:justify-self-start min-[801px]:text-left">
            {block.eyebrow}
          </p>
        ) : null}
        <h2
          ref={headingRef}
          className="font-serif text-center text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text min-[801px]:text-left"
        >
          {headingGroups.map((group, groupIndex) => (
            <span key={`group-${groupIndex}`} className="block">
              {group.phrases.map((phrase, idx) => {
                const currentIndex = phraseIndex
                phraseIndex += 1
                return (
                  <span
                    key={`${phrase}-${currentIndex}`}
                    className={[
                      'block',
                      idx > 0 ? 'mt-1 min-[801px]:mt-0' : '',
                      group.phrases.length > 1 ? 'min-[801px]:inline-block' : 'min-[801px]:block',
                      idx > 0 ? 'min-[801px]:ml-[0.25em]' : '',
                    ].join(' ')}
                  >
                    <span
                      className={headingRevealed ? 'animate-home-enter inline-block' : 'inline-block opacity-0'}
                      style={
                        headingRevealed
                          ? ({animationDelay: `${currentIndex * 500}ms`} as CSSProperties)
                          : ({opacity: 0} as CSSProperties)
                      }
                    >
                      {phrase}
                    </span>
                  </span>
                )
              })}
            </span>
          ))}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-7 min-[700px]:grid-cols-2 min-[700px]:gap-6 min-[901px]:grid-cols-4">
        {block.members?.map((member, index) => {
          const video = (member as {video?: AboutTeamVideo}).video
          const hasMedia = Boolean(video?.asset?._ref || member.image?.asset?._ref)

          return (
            <article key={member._key ?? `${member.name}-${index}`} className="flex flex-col gap-7 min-[700px]:gap-5">
              <div className={['relative aspect-[4/5] w-full overflow-hidden rounded-[4px]', toneClasses[member.tone || 'leaf'] || toneClasses.leaf].join(' ')}>
                {hasMedia ? (
                  <SanityMedia
                    image={member.image}
                    video={video}
                    alt={member.image?.alt || member.name || member.label || ''}
                    className={['absolute inset-0 h-full w-full object-cover', mediaFilterClass].join(' ')}
                    loading="eager"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px]" />
                )}
                <span className="absolute left-4 top-4 rounded-[2px] bg-[color:color-mix(in_oklch,var(--biopack-bg)_90%,transparent)] px-2 py-1 font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">
                  {member.label}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-serif text-[20px] leading-[1.15] tracking-[-0.008em] text-biopack-text">{member.name}</h4>
                <p className="text-[13px] leading-[1.55] text-biopack-text-body">{member.role}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}