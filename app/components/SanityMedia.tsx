import type {ReactNode} from 'react'

import SanityImage from '@/app/components/SanityImage'
import {resolveSanityFileUrl, urlForImage} from '@/sanity/lib/media'

type SanityImageValue = {
  asset?: {
    _ref?: string | null
  } | null
  alt?: string | null
  crop?: {
    _type?: 'sanity.imageCrop'
    top?: number
    bottom?: number
    left?: number
    right?: number
  } | null
  hotspot?: {
    _type?: 'sanity.imageHotspot'
    x?: number
    y?: number
    height?: number
    width?: number
  } | null
}

type SanityVideoValue = {
  asset?: {
    _ref?: string | null
  } | null
  autoplay?: boolean | null
  loop?: boolean | null
  muted?: boolean | null
  poster?: SanityImageValue | null
  showControls?: boolean | null
}

type SanityMediaProps = {
  image?: SanityImageValue | null
  video?: SanityVideoValue | null
  alt?: string
  className?: string
  fallback?: ReactNode
  loading?: 'lazy' | 'eager'
}

export default function SanityMedia({
  image,
  video,
  alt = '',
  className = '',
  fallback = null,
  loading,
}: SanityMediaProps) {
  const videoRef = video?.asset?._ref
  const imageRef = image?.asset?._ref

  if (videoRef) {
    const src = resolveSanityFileUrl(videoRef)
    const posterRef = video.poster?.asset?._ref
    const poster = posterRef && video.poster ? urlForImage(video.poster).width(1600).fit('crop').url() : undefined

    if (!src) {
      return fallback
    }

    return (
      <video
        aria-label={alt || undefined}
        autoPlay={video.autoplay ?? true}
        className={['block align-bottom', className].join(' ')}
        controls={video.showControls ?? false}
        loop={video.loop ?? true}
        muted={video.muted ?? true}
        playsInline
        poster={poster}
      >
        <source src={src} />
      </video>
    )
  }

  if (imageRef) {
    return (
      <SanityImage
        id={imageRef}
        alt={alt}
        crop={image?.crop}
        hotspot={image?.hotspot}
        className={className}
        loading={loading}
      />
    )
  }

  return fallback
}