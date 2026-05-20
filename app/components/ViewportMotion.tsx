'use client'

import {PropsWithChildren, useEffect, useMemo, useRef, useState} from 'react'
import {useRouter} from 'next/navigation'

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches)
    }

    updatePreference()
    mediaQuery.addEventListener('change', updatePreference)

    return () => {
      mediaQuery.removeEventListener('change', updatePreference)
    }
  }, [])

  return prefersReducedMotion
}

type RevealOnScrollProps = PropsWithChildren<{
  className?: string
  delayMs?: number
}>

export function RevealOnScroll({children, className = '', delayMs = 0}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [armed, setArmed] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      setArmed(false)
      setRevealed(true)
      return
    }

    const element = containerRef.current

    if (!element) {
      return
    }

    const rect = element.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const isAlreadyVisible = rect.top < viewportHeight * 0.92 && rect.bottom > 0

    if (isAlreadyVisible) {
      setArmed(false)
      setRevealed(true)
      return
    }

    setArmed(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [prefersReducedMotion])

  return (
    <div
      ref={containerRef}
      className={[
        className,
        'transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]',
        armed && !revealed ? 'translate-y-6 opacity-0 blur-[2px]' : 'translate-y-0 opacity-100 blur-0',
      ].join(' ')}
      style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
    >
      {children}
    </div>
  )
}

type HighlightOnScrollProps = PropsWithChildren<{
  as?: 'div' | 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  className?: string
  delayMs?: number
  fromClassName?: string
  toClassName?: string
}>

export function HighlightOnScroll({
  children,
  as = 'div',
  className = '',
  delayMs = 0,
  fromClassName = 'opacity-35 text-biopack-text-muted',
  toClassName = 'opacity-100 text-biopack-text',
}: HighlightOnScrollProps) {
  const containerRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true)
      return
    }

    const element = containerRef.current

    if (!element) {
      return
    }

    let frameId = 0

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frameId = window.requestAnimationFrame(() => {
              setRevealed(true)
            })
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    observer.observe(element)

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }

      observer.disconnect()
    }
  }, [prefersReducedMotion])

  const Tag = as

  return (
    <Tag
      ref={containerRef as never}
      className={[
        className,
        'transition-[opacity,color,filter] duration-[2100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,color]',
        revealed ? toClassName : fromClassName,
      ].join(' ')}
      style={delayMs ? {transitionDelay: `${delayMs}ms`} : undefined}
    >
      {children}
    </Tag>
  )
}

type LazyRenderOnScrollProps = PropsWithChildren<{
  className?: string
  placeholderClassName?: string
  rootMargin?: string
}>

export function LazyRenderOnScroll({
  children,
  className = '',
  placeholderClassName = 'min-h-[720px]',
  rootMargin = '240px 0px',
}: LazyRenderOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [rendered, setRendered] = useState(false)

  useEffect(() => {
    const element = containerRef.current

    if (!element || rendered) {
      return
    }

    const rect = element.getBoundingClientRect()
    const viewportHeight = window.innerHeight
    const isAlreadyNearViewport = rect.top < viewportHeight + 240

    if (isAlreadyNearViewport) {
      setRendered(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRendered(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.01,
        rootMargin,
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [rendered, rootMargin])

  return (
    <div ref={containerRef} className={rendered ? className : placeholderClassName}>
      {rendered ? children : null}
    </div>
  )
}

type ParallaxShiftProps = PropsWithChildren<{
  className?: string
  amount?: number
}>

export function ParallaxShift({children, className = '', amount = 0.08}: ParallaxShiftProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const element = containerRef.current

    if (!element) {
      return
    }

    if (prefersReducedMotion) {
      element.style.transform = ''
      return
    }

    let frameId = 0

    const updatePosition = () => {
      frameId = 0

      const rect = element.getBoundingClientRect()
      const viewportHeight = window.innerHeight

      if (rect.bottom <= 0 || rect.top >= viewportHeight) {
        return
      }

      const center = rect.top + rect.height / 2
      const offset = (center - viewportHeight / 2) * amount

      element.style.transform = `translate3d(0, ${-offset}px, 0)`
    }

    const requestUpdate = () => {
      if (frameId) {
        return
      }

      frameId = window.requestAnimationFrame(updatePosition)
    }

    requestUpdate()
    window.addEventListener('scroll', requestUpdate, {passive: true})
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)

      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }

      element.style.transform = ''
    }
  }, [amount, prefersReducedMotion])

  return (
    <div ref={containerRef} className={['will-change-transform', className].join(' ')}>
      {children}
    </div>
  )
}

type AnimatedCountProps = {
  value: string | number
  suffix?: string
  durationMs?: number
  className?: string
}

type ParsedCount = {
  prefix: string
  target: number
  decimals: number
  suffix: string
}

function parseCountValue(value: string | number): ParsedCount | null {
  if (typeof value === 'number') {
    const decimals = Number.isInteger(value) ? 0 : value.toString().split('.')[1]?.length || 0

    return {
      prefix: '',
      target: value,
      decimals,
      suffix: '',
    }
  }

  const normalized = value.trim()
  const match = normalized.match(/^(?<prefix>[^\d+-]*)(?<number>[+-]?\d*\.?\d+)(?<suffix>.*)$/)

  if (!match?.groups) {
    return null
  }

  const numericValue = Number.parseFloat(match.groups.number)

  if (Number.isNaN(numericValue)) {
    return null
  }

  return {
    prefix: match.groups.prefix || '',
    target: numericValue,
    decimals: match.groups.number.split('.')[1]?.length || 0,
    suffix: match.groups.suffix || '',
  }
}

export function AnimatedCount({value, suffix = '', durationMs = 1600, className = ''}: AnimatedCountProps) {
  const valueRef = useRef<HTMLSpanElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const parsedValue = useMemo(() => parseCountValue(value), [value])

  useEffect(() => {
    const element = valueRef.current

    if (!element || !parsedValue) {
      return
    }

    const combinedSuffix = `${parsedValue.suffix}${suffix}`
    const formatter = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: parsedValue.decimals,
      maximumFractionDigits: parsedValue.decimals,
    })

    const formatValue = (currentValue: number) => {
      return `${parsedValue.prefix}${formatter.format(currentValue)}${combinedSuffix}`
    }

    element.textContent = formatValue(parsedValue.target)

    if (prefersReducedMotion) {
      return
    }

    let frameId = 0

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          const startedAt = performance.now()
          element.textContent = formatValue(0)

          const tick = (timestamp: number) => {
            const progress = Math.min((timestamp - startedAt) / durationMs, 1)
            const easedProgress = 1 - (1 - progress) ** 3
            const nextValue = parsedValue.target * easedProgress

            element.textContent = formatValue(progress >= 1 ? parsedValue.target : nextValue)

            if (progress < 1) {
              frameId = window.requestAnimationFrame(tick)
            }
          }

          frameId = window.requestAnimationFrame(tick)
          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.4,
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()

      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [durationMs, parsedValue, prefersReducedMotion, suffix])

  if (!parsedValue) {
    return <span className={className}>{value}</span>
  }

  return (
    <span ref={valueRef} className={className}>
      {`${parsedValue.prefix}${value}${suffix}`}
    </span>
  )
}

export function PrefetchRoute({href, delayMs = 0}: {href: string; delayMs?: number}) {
  const router = useRouter()

  useEffect(() => {
    const id = delayMs > 0 ? setTimeout(() => router.prefetch(href), delayMs) : (router.prefetch(href), undefined)
    return () => { if (id !== undefined) clearTimeout(id) }
  }, [href, delayMs, router])

  return null
}