import type {APIRoute} from 'astro'
import {sanityClient} from 'sanity:client'

import {siteUrlQuery} from '../lib/queries'

// Vercel preview deployments stay out of Google; only production is indexed.
export const GET: APIRoute = async ({site}) => {
  const base = (await sanityClient.fetch(siteUrlQuery)) || site
  const isProduction = process.env.VERCEL_ENV === 'production' || !process.env.VERCEL_ENV
  const rules = isProduction ? 'Allow: /\nDisallow: /admin' : 'Disallow: /'
  return new Response(`User-agent: *\n${rules}\n\nSitemap: ${new URL('/sitemap.xml', base)}\n`)
}
