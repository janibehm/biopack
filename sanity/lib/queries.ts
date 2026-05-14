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
      _type == "aboutHeroBlock" => {
        ...
      },
      _type == "aboutMissionStatementBlock" => {
        ...
      },
      _type == "aboutPrinciplesGridBlock" => {
        ...
      },
      _type == "aboutStatsBlock" => {
        ...
      },
      _type == "aboutRoasteryTeamBlock" => {
        ...
      },
      _type == "aboutGrowthTimelineBlock" => {
        ...
      },
      _type == "aboutCuppingCtaBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "pageBottomCtaBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "contactHeroBlock" => {
        ...
      },
      _type == "contactDetailsStripBlock" => {
        ...
      },
      _type == "contactInquiryFormBlock" => {
        ...
      },
      _type == "contactFaqAccordionBlock" => {
        ...
      },
      _type == "coffeesHeroBlock" => {
        ...
      },
      _type == "coffeesCategoriesBlock" => {
        ...
      },
      _type == "coffeesBeanCatalogueBlock" => {
        ...
      },
      _type == "coffeesWholesaleSampleCtaBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      },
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
      _type == "originsHeroBlock" => {
        ...
      },
      _type == "originsHarvestTrackerBlock" => {
        ...
      },
      _type == "originsStoryCardsBlock" => {
        ...
      },
      _type == "originsPriceTransparencyBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "roastingHeroBlock" => {
        ...
      },
      _type == "roastingMetricsStripBlock" => {
        ...
      },
      _type == "roastingComparisonToolBlock" => {
        ...
      },
      _type == "roastingMaillardWindowBlock" => {
        ...
      },
      _type == "roastingProcessCardsBlock" => {
        ...
      },
      _type == "roastingSpecSheetsCtaBlock" => {
        ...,
        button {
          ${buttonFields}
        }
      },
      _type == "homeReleaseCardsBlock" => {
        ...,
        cards[]{
          ...,
          link {
            ${resolvedLinkFields}
          }
        }
      },
      _type == "homeSubscriptionCtaBlock" => {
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
