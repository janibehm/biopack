import {defineQuery} from 'next-sanity'

export const settingsQuery = defineQuery(`
  *[_type == "settings"][0]{
    ...,
    footerButton {
      ...,
      link {
        ...,
        "page": page->slug.current,
        "post": post->slug.current
      }
    }
  }
`)

const linkReference = /* groq */ `
  _type == "link" => {
    "page": page->slug.current,
    "post": post->slug.current
  }
`

const resolvedLinkFields = /* groq */ `
  ...,
  ${linkReference}
`

const buttonFields = /* groq */ `
  ...,
  link {
    ${resolvedLinkFields}
  }
`

export const getPageQuery = defineQuery(`
  *[_type == 'page' && slug.current == $slug][0]{
    _id,
    _type,
    name,
    slug,
    heading,
    subheading,
    "pageBuilder": pageBuilder[]{
      ...,
      _type == "callToAction" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "hero" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "homeHeroBlock" => {
        ...,
        primaryButton {
          ${buttonFields}
        },
        secondaryButton {
          ${buttonFields}
        }
      },
      _type == "applicationsGlanceBlock" => {
        ...,
        cards[]{
          ...,
          link {
            ${resolvedLinkFields}
          }
        }
      },
      _type == "transitionCtaBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      }
      // Add GROQ expansions for your custom block types here
    }
  }
`)

export const allPagesQuery = defineQuery(`
  *[_type == 'page' && defined(slug.current)]{
    "slug": slug.current
  }
`)
