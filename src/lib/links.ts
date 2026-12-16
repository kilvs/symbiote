/** Reads a URL without throwing. A half-typed address from the Studio ("https://") gives null
 * instead of a server error on the whole page. */
export function parseUrl(value: string, base?: string | URL) {
  try {
    return new URL(value, base)
  } catch {
    return null
  }
}

// Links that leave the site open in a new tab, with rel="noopener" so the other site can't
// control this one. Links within the site never do, unless an editor turns it on.
export function opensInNewTab(href: string | null | undefined, newTab: boolean | null | undefined, currentHost: string) {
  if (newTab) return true
  return Boolean(href && /^https?:\/\//.test(href) && parseUrl(href)?.host !== currentHost)
}
