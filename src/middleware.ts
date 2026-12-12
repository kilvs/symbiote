import {defineMiddleware} from 'astro:middleware'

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

export const onRequest = defineMiddleware(async ({cookies, locals}, next) => {
  locals.draftMode = isDraftMode(cookies)
  const response = await next()
  for (const [name, value] of Object.entries(securityHeaders)) response.headers.set(name, value)
  // Drafts are private: never let a browser or CDN keep them.
  if (locals.draftMode) response.headers.set('cache-control', 'private, no-store')
  return response
})
