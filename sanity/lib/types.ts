import {GetPageQueryResult, Page} from '@/sanity.types'

type SchemaPageBuilderSection = NonNullable<NonNullable<Page['pageBuilder']>[number]>
type QueriedPageBuilderSection = NonNullable<NonNullable<GetPageQueryResult>['pageBuilder']>[number]

export type PageBuilderSection = SchemaPageBuilderSection | QueriedPageBuilderSection
export type ExtractPageBuilderType<T extends PageBuilderSection['_type']> = Extract<
  PageBuilderSection,
  {_type: T}
>

// Represents a Link after GROQ dereferencing (page/post become slug strings)
export type DereferencedLink = {
  _type: 'link'
  linkType?: 'href' | 'page' | 'post' | 'contact'
  href?: string
  page?: string | null
  post?: string | null
  openInNewTab?: boolean
}
