import type {APIRoute} from 'astro'
import {sanityClient} from 'sanity:client'

import {parseUrl} from '../lib/links'
import {siteUrlQuery} from '../lib/queries'

// Nothing is crawled until launch: set PUBLIC_INDEXABLE=true on the Vercel production
// environment to open the site. Preview deployments always stay blocked.
export const GET: APIRoute = async ({site}) => {
  const siteUrl = await sanityClient.fetch(siteUrlQuery)
  const base = (siteUrl && parseUrl(siteUrl)) || site
  const isProduction = process.env.VERCEL_ENV === 'production' || !process.env.VERCEL_ENV
  const indexable = isProduction && process.env.PUBLIC_INDEXABLE === 'true'
  const rules = indexable ? 'Allow: /\nDisallow: /admin' : 'Disallow: /'
  return new Response(`User-agent: *\n${rules}\n\nSitemap: ${new URL('/sitemap.xml', base)}\n`)
}
