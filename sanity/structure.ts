import type {StructureResolver} from 'sanity/structure'

// The Studio sidebar, grouped like Webflow's panels: Pages, CMS collections, then site config.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.divider().title('Pages'),
      S.documentTypeListItem('page').title('Pages'),

      S.divider().title('CMS / Collections'),
      S.documentTypeListItem('post').title('Blogs'),

      S.divider().title('Config'),
      S.listItem().singleton('settings').title('Site settings'),
    ])
