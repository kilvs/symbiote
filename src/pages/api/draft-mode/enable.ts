import {validatePreviewUrl} from '@sanity/preview-url-secret'
import type {APIRoute} from 'astro'
import {SANITY_API_READ_TOKEN} from 'astro:env/server'
import {sanityClient} from 'sanity:client'

import {DRAFT_COOKIE, DRAFT_HOURS, draftCookieValue} from '../../../lib/draft-mode'

// The Studio's Visual tab opens this URL with a one-time secret. If Sanity confirms
// the secret, we set the draft cookie and send the editor to the page they asked for.
export const GET: APIRoute = async ({request, cookies, redirect}) => {
  if (!SANITY_API_READ_TOKEN) {
    return new Response('Set SANITY_API_READ_TOKEN to preview drafts (see .env.example).', {status: 500})
  }

  const client = sanityClient.withConfig({token: SANITY_API_READ_TOKEN, useCdn: false})
  const {isValid, redirectTo = '/'} = await validatePreviewUrl(client, request.url)
  if (!isValid) return new Response('Invalid secret', {status: 401})

  cookies.set(DRAFT_COOKIE, draftCookieValue(), {
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: import.meta.env.PROD,
    maxAge: 60 * 60 * DRAFT_HOURS,
  })
  return redirect(redirectTo, 307)
}
