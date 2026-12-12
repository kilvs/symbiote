import type {APIRoute} from 'astro'

import {DRAFT_COOKIE} from '../../../lib/draft-mode'

export const GET: APIRoute = ({cookies, redirect, url}) => {
  cookies.delete(DRAFT_COOKIE, {path: '/'})
  // Only same-site paths, so this can't be used to bounce visitors elsewhere.
  const target = url.searchParams.get('redirect') ?? '/'
  return redirect(target.startsWith('/') && !target.startsWith('//') ? target : '/', 307)
}
