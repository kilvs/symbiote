import {createHmac, timingSafeEqual} from 'node:crypto'

import type {AstroCookies} from 'astro'
import {SANITY_API_READ_TOKEN} from 'astro:env/server'

// Draft mode is a cookie set after the Studio proves who is asking (see pages/api/draft-mode).
// Its value is an expiry time signed with the read token, so nobody can switch drafts on by hand
// and a copied cookie stops working when it expires, like a share link.
export const DRAFT_COOKIE = 'sanity-draft-mode'
export const DRAFT_HOURS = 8

const sign = (expires: string) =>
  createHmac('sha256', SANITY_API_READ_TOKEN ?? '').update(`${DRAFT_COOKIE}.${expires}`).digest('hex')

/** A new cookie value, valid for DRAFT_HOURS from now. */
export function draftCookieValue() {
  const expires = String(Date.now() + DRAFT_HOURS * 60 * 60 * 1000)
  return `${expires}.${sign(expires)}`
}

export function isDraftMode(cookies: AstroCookies): boolean {
  const value = cookies.get(DRAFT_COOKIE)?.value
  if (!SANITY_API_READ_TOKEN || !value) return false

  const [expires, signature = ''] = value.split('.')
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now()) return false
  const expected = Buffer.from(sign(expires))
  const actual = Buffer.from(signature)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}
