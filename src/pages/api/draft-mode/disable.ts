import type {APIRoute} from 'astro'

import {DRAFT_COOKIE} from '../../../lib/draft-mode'
import {parseUrl} from '../../../lib/links'

export const GET: APIRoute = ({cookies, redirect, url}) => {
  cookies.delete(DRAFT_COOKIE, {path: '/'})
  // Only pages on this site, so this can't be used to bounce visitors elsewhere. Reading it as a
  // URL catches tricks a text check misses, like /\evil.com, which browsers treat as //evil.com.
  const target = parseUrl(url.searchParams.get('redirect') ?? '/', url)
  const sameSite = target?.origin === url.origin
  return redirect(target && sameSite ? target.pathname + target.search + target.hash : '/', 307)
}
