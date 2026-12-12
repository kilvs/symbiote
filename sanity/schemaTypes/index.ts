import {page} from './documents/page'
import {post} from './documents/post'
import {settings} from './documents/settings'
import {customCode} from './objects/customCode'
import {imageWithAlt} from './objects/imageWithAlt'
import {link} from './objects/link'
import {richText} from './objects/richText'
import {seo} from './objects/seo'
import {sections} from './sections'

export const schemaTypes = [page, post, settings, customCode, imageWithAlt, link, richText, seo, ...sections]
