import {defineDocuments, defineLocations, type PresentationPluginOptions} from 'sanity/presentation'

const pagePath = (slug?: string) => (slug === 'home' ? '/' : `/${slug}`)

// Tells the visual editor which document a URL shows, and where a document appears.
export const resolve: PresentationPluginOptions['resolve'] = {
  mainDocuments: defineDocuments([
    {route: '/', filter: `_type == "page" && slug.current == "home"`},
    {route: '/blog/:slug', filter: `_type == "post" && slug.current == $slug`},
    {route: '/:slug', filter: `_type == "page" && slug.current == $slug`},
  ]),
  locations: {
    page: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({locations: doc?.slug ? [{title: doc.title, href: pagePath(doc.slug)}] : []}),
    }),
    post: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: doc?.slug
          ? [{title: doc.title, href: `/blog/${doc.slug}`}, {title: 'Blog', href: '/blog'}]
          : [],
      }),
    }),
    settings: defineLocations({
      message: 'Used on every page',
      tone: 'positive',
      locations: [{title: 'Home', href: '/'}],
    }),
  },
}
