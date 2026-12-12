import type {APIRoute} from 'astro'
import {sanityClient} from 'sanity:client'

import {sitemapQuery} from '../lib/queries'

// Built from Sanity on each request, so new pages appear without a redeploy, like Webflow's auto sitemap.
export const GET: APIRoute = async ({site}) => {
  const {siteUrl, pages, posts} = await sanityClient.fetch(sitemapQuery)
  const base = siteUrl || site
  const entries = [
    ...pages.map((page) => ({path: page.slug === 'home' ? '/' : `/${page.slug}`, updated: page._updatedAt})),
    ...posts.map((post) => ({path: `/blog/${post.slug}`, updated: post._updatedAt})),
  ]

  const urls = entries
    .map(({path, updated}) => `<url><loc>${new URL(path, base)}</loc><lastmod>${updated}</lastmod></url>`)
    .join('')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    {headers: {'content-type': 'application/xml'}},
  )
}
