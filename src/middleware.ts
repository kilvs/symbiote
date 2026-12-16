import type {APIContext, MiddlewareNext} from 'astro'
import {defineMiddleware} from 'astro:middleware'

import {studioPath} from '../sanity/env'

import {isDraftMode} from './lib/draft-mode'

// Sent with every page. They tell browsers to use HTTPS only, not to guess file types, to share
// less of the address with other sites, and not to let other websites show this site in a frame
// (the Studio's Visual tab still can: it's the same site).
const securityHeaders = {
  'strict-transport-security': 'max-age=63072000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'SAMEORIGIN',
  'content-security-policy': "frame-ancestors 'self'",
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
}

// The Studio and API routes handle their own paths.
const ownPaths = [studioPath, '/api']
const isOwnPath = (path: string) => ownPaths.some((own) => path === own || path.startsWith(`${own}/`))

export const onRequest = defineMiddleware(async ({cookies, locals, url, redirect}, next) => {
  locals.draftMode = isDraftMode(cookies)
  const response = needsSlashRemoved(url.pathname) ? await withoutSlash(url, next, redirect) : await next()
  for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value)
  // Drafts are private: never let a browser or CDN keep them.
  if (locals.draftMode) response.headers.set('cache-control', 'private, no-store')
  return response
})

// One address per page: /about/ goes to /about, so Google doesn't see two copies.
function needsSlashRemoved(path: string) {
  return path.length > 1 && path.endsWith('/') && !isOwnPath(path)
}

// The path without the slash is rendered once first. If it is a 404, or Site settings > Redirects
// sends it elsewhere, that answer goes straight back, so an old URL takes one hop, not two.
// The cost: a slash URL renders its page once before the 301. Links on the site never end in a
// slash, so only typed or old links pay it.
async function withoutSlash(url: URL, next: MiddlewareNext, redirect: APIContext['redirect']) {
  // Leading slashes collapse too, so //evil.com/ can't become a link to another site.
  const path = '/' + url.pathname.replace(/^\/+|\/+$/g, '')
  const response = await next(path + url.search)
  if (response.status === 404 || (response.status >= 300 && response.status < 400)) return response
  await response.body?.cancel() // the page itself isn't sent, so stop rendering it
  return redirect(path + url.search, 301)
}
