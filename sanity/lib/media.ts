import imageUrlBuilder from '@sanity/image-url'
import type {SanityImageSource} from '@sanity/image-url/lib/types/types'

import {dataset, projectId} from '@/sanity/lib/api'

const builder = imageUrlBuilder({
  projectId: projectId || '',
  dataset: dataset || '',
})

export function urlForImage(source: SanityImageSource) {
  return builder.image(source)
}

export function resolveSanityFileUrl(assetRef?: string | null) {
  if (!assetRef) {
    return null
  }

  const match = /^file-(.+)-([a-z0-9]+)$/i.exec(assetRef)

  if (!match) {
    return null
  }

  const [, assetId, extension] = match

  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${assetId}.${extension}`
}