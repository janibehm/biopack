import PageDarkHeroBlock from '@/app/blocks/page-dark-hero-block'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type CoffeesHeroBlockType = ExtractPageBuilderType<'coffeesHeroBlock'>

export default function CoffeesHeroBlock({block}: {block: CoffeesHeroBlockType}) {
  return <PageDarkHeroBlock block={block} />
}
