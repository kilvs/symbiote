import {sanityClient} from 'sanity:client'

import {parseUrl} from './links'
import {redirectsQuery} from './queries'

// Site settings > Redirects. Routes call this only when no page matches the URL,
// so normal page views cost no extra request.
export async function redirectFor(url: URL): Promise<Response | null> {
  // Compared decoded on both sides, so /café matches a rule typed as /café or as /caf%C3%A9.
  const path = decode(url.pathname.replace(/\/+$/, '') || '/')
  const redirects = ((await sanityClient.fetch(redirectsQuery)) ?? []).map((r) => ({...r, from: r.from && decode(r.from)}))

  // Exact rules win; then wildcards like /blog/(.*) -> /news/$1, in list order.
  const exact = redirects.find((r) => r.from === path)
  const match = exact ? {redirect: exact, groups: []} : wildcardMatch(redirects, path)
  if (!match?.redirect.to) return null

  const location = match.redirect.to.replace(/\$(\d)/g, (_, n) => match.groups[Number(n) - 1] ?? '')
  // Reading it as a URL encodes characters like é again (a header can't carry them) and skips a
  // target that isn't a real address yet.
  const target = parseUrl(location, url)
  if (!target) return null
  // A rule that points back at the same URL (even written encoded) would loop forever.
  const samePage = target.origin === url.origin && decode(target.pathname.replace(/\/+$/, '') || '/') === path
  if (samePage) return null
  return new Response(null, {
    status: match.redirect.permanent === false ? 302 : 301,
    headers: {location: target.href},
  })
}

// A malformed % sequence (like /100%) stays as it was instead of throwing.
function decode(path: string) {
  try {
    return decodeURIComponent(path)
  } catch {
    return path
  }
}

type Redirect = {from: string | null; to: string | null; permanent: boolean | null}

function wildcardMatch(redirects: Redirect[], path: string) {
  for (const redirect of redirects) {
    if (!redirect.from?.includes('(.*)')) continue
    // Escape everything except the (.*) parts, so a "." in a path is just a dot.
    const pattern = redirect.from
      .split('(.*)')
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('(.*)')
    const groups = new RegExp(`^${pattern}$`).exec(path)
    if (groups) return {redirect, groups: groups.slice(1)}
  }
  return null
}
