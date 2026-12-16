import {defineQuery} from 'groq'

// Shared projections. Links resolve to a ready-to-use href here, so components stay simple.
const link = /* groq */ `
  _key,
  label,
  newTab,
  "href": select(
    type == "page" => select(page->slug.current == "home" => "/", "/" + page->slug.current)
      + select(defined(anchor) && anchor != "" => "#" + anchor, ""),
    type == "post" => "/blog/" + post->slug.current,
    url
  )
`
const image = /* groq */ `alt, crop, hotspot, asset->{_id, url, metadata{lqip, dimensions}}`
const richText = /* groq */ `..., _type == "imageWithAlt" => {${image}}`
const seo = /* groq */ `seo{title, description, canonical, noIndex, schemaMarkup, "image": image.asset->url}`
const customCode = /* groq */ `customCode{head, footer}`
// The site language comes along so dates are written the way the site reads.
const siteLanguage = /* groq */ `"language": *[_type == "settings"][0].language`
const postCard = /* groq */ `_id, title, excerpt, publishedAt, "href": "/blog/" + slug.current, image{${image}}, ${siteLanguage}`

export const settingsQuery = defineQuery(`*[_type == "settings"][0]{
  siteName,
  siteUrl,
  language,
  "favicon": favicon.asset->url,
  "webclip": webclip.asset->url,
  integrations,
  "logo": logo.asset->{url, "width": metadata.dimensions.width, "height": metadata.dimensions.height},
  footerText,
  navigation[]{${link}},

  headerButton{${link}},
  ${seo},
  ${customCode}
}`)

export const pageQuery = defineQuery(`*[_type == "page" && slug.current == $slug][0]{
  _id,
  _type,
  title,
  ${seo},
  ${customCode},
  sections[]{
    ...,
    _type == "hero" => {buttons[]{${link}}, image{${image}}},
    _type == "textSection" => {body[]{${richText}}},
    _type == "mediaText" => {body[]{${richText}}, button{${link}}, image{${image}}},
    _type == "cardGrid" => {cards[]{..., image{${image}}, link{${link}}}},
    _type == "cta" => {button{${link}}},
    _type == "postList" => {
      "posts": *[_type == "post" && defined(slug.current)] | order(publishedAt desc)[0...12]{${postCard}}
    }
  }
}`)

export const postsQuery = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc){${postCard}}`)

export const postQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0]{
  _id,
  _type,
  title,
  publishedAt,
  excerpt,
  image{${image}},
  body[]{${richText}},
  ${siteLanguage},
  ${seo},
  ${customCode}
}`)

export const sitemapQuery = defineQuery(`{
  "siteUrl": *[_type == "settings"][0].siteUrl,
  "pages": *[_type == "page" && defined(slug.current) && seo.noIndex != true]{"slug": slug.current, _updatedAt},
  "posts": *[_type == "post" && defined(slug.current) && seo.noIndex != true]{"slug": slug.current, _updatedAt}
}`)

export const siteUrlQuery = defineQuery(`*[_type == "settings"][0].siteUrl`)

export const redirectsQuery = defineQuery(`*[_type == "settings"][0].redirects[]{from, to, permanent}`)
