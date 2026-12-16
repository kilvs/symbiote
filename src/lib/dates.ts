import {stegaClean} from '@sanity/client/stega'

/**
 * A date written the way the site's language reads it (Site settings > General > Language):
 * en-AU gives "10 December 2026", en gives "December 10, 2026".
 * Dates are date-only (no time), so they're read in UTC: a machine in another time zone
 * would otherwise show the day before.
 */
export function formatDate(iso: string, language: string | null | undefined) {
  const date = new Date(iso)
  const options = {dateStyle: 'long', timeZone: 'UTC'} as const
  try {
    return date.toLocaleDateString(stegaClean(language) || 'en', options)
  } catch {
    // A malformed code (like EN_au, imported past the Studio's check) throws; an unknown but
    // well-formed one falls back on its own.
    return date.toLocaleDateString('en', options)
  }
}
