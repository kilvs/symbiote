import type {PageQueryResult} from '../sanity.types'

// One page-builder section, typed from the GROQ query. SectionOf<'hero'> is the hero's data.
export type Section = NonNullable<NonNullable<PageQueryResult>['sections']>[number]
export type SectionOf<T extends Section['_type']> = Extract<Section, {_type: T}>
