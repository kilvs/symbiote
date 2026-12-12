import {createHmac, timingSafeEqual} from 'node:crypto'

import type {AstroCookies} from 'astro'
import {SANITY_API_READ_TOKEN} from 'astro:env/server'

// Draft mode is a cookie set after the Studio proves who is asking (see pages/api/draft-mode).
// Its value is signed with the read token, so nobody can switch drafts on by hand.
export const DRAFT_COOKIE = 'sanity-draft-mode'

export const draftCookieValue = () =>
  createHmac('sha256', SANITY_API_READ_TOKEN ?? '').update(DRAFT_COOKIE).digest('hex')

export function isDraftMode(cookies: AstroCookies): boolean {
  const value = cookies.get(DRAFT_COOKIE)?.value
  if (!SANITY_API_READ_TOKEN || !value) return false

  const expected = Buffer.from(draftCookieValue())
  const actual = Buffer.from(value)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}
