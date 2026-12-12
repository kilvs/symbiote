import {sanityClient} from 'sanity:client'

import {redirectsQuery} from './queries'

// Site settings > Redirects. Routes call this only when no page matches the URL,
// so normal page views cost no extra request.
export async function redirectFor(url: URL): Promise<Response | null> {
  const path = url.pathname.replace(/\/+$/, '') || '/'
  const redirects = (await sanityClient.fetch(redirectsQuery)) ?? []

  // Exact rules win; then wildcards like /blog/(.*) -> /news/$1, in list order.
  const exact = redirects.find((r) => r.from === path)
  const match = exact ? {redirect: exact, groups: []} : wildcardMatch(redirects, path)
  if (!match?.redirect.to) return null

  const location = match.redirect.to.replace(/\$(\d)/g, (_, n) => match.groups[Number(n) - 1] ?? '')
  // A rule that points back at the same URL would loop forever, so treat it as no redirect.
  if (location.replace(/\/+$/, '') === path) return null
  return new Response(null, {
    status: match.redirect.permanent === false ? 302 : 301,
    headers: {location},
  })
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
