import {
  PortableText as PortableTextReact,
  type PortableTextBlock,
  type PortableTextComponents,
} from 'next-sanity'

import ResolvedLink from '@/app/components/ResolvedLink'
import SanityMedia from '@/app/components/SanityMedia'
import {DereferencedLink} from '@/sanity/lib/types'

export const portableTextComponents: PortableTextComponents = {
  marks: {
    link: ({children, value}) => {
      const link = value as DereferencedLink
      return (
        <ResolvedLink
          link={link}
          className="underline transition hover:opacity-80"
        >
          {children}
        </ResolvedLink>
      )
    },
  },
  types: {
    image: ({value}) => {
      const image = value as {
        alt?: string
        caption?: string
      }

      return (
        <figure className="my-8 overflow-hidden rounded-[4px]">
          <SanityMedia
            image={value as Parameters<typeof SanityMedia>[0]['image']}
            alt={image.alt || ''}
            className="h-auto w-full"
          />
          {image.caption ? (
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-biopack-text-muted">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    },
    video: ({value}) => {
      const video = value as {
        caption?: string
      }

      return (
        <figure className="my-8 overflow-hidden rounded-[4px]">
          <SanityMedia
            video={value as Parameters<typeof SanityMedia>[0]['video']}
            className="h-auto w-full"
          />
          {video.caption ? (
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-biopack-text-muted">
              {video.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    },
  },
}

export default function PortableText({
  value,
  className = '',
}: {
  value: PortableTextBlock[]
  className?: string
}) {
  return (
    <div className={`prose max-w-none ${className}`}>
      <PortableTextReact value={value} components={portableTextComponents} />
    </div>
  )
}
