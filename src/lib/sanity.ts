import type {ClientReturn, QueryParams} from '@sanity/client'
import {SANITY_API_READ_TOKEN} from 'astro:env/server'
import {sanityClient} from 'sanity:client'

// Every page fetches through here. Visitors get published content from Sanity's CDN.
// Editors in draft mode get drafts, plus hidden markers that power click-to-edit.
export function loadQuery<const Q extends string>(query: Q, params: QueryParams, draftMode: boolean) {
  if (!draftMode) return sanityClient.fetch<ClientReturn<Q>>(query, params)

  return sanityClient.fetch<ClientReturn<Q>>(query, params, {
    perspective: 'drafts',
    token: SANITY_API_READ_TOKEN,
    useCdn: false,
    stega: true,
    resultSourceMap: 'withKeyArraySelector',
  })
}
