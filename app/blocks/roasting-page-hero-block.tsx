import PageDarkHeroBlock from '@/app/blocks/page-dark-hero-block'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingHeroBlockType = ExtractPageBuilderType<'roastingHeroBlock'>

export default function RoastingHeroBlock({block}: {block: RoastingHeroBlockType}) {
  return <PageDarkHeroBlock block={block} />
}
