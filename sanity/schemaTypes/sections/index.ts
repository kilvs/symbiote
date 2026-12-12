import {cardGrid} from './cardGrid'
import {cta} from './cta'
import {faq} from './faq'
import {hero} from './hero'
import {mediaText} from './mediaText'
import {postList} from './postList'
import {textSection} from './textSection'

// Every section an editor can add to a page. Adding one: schema here, component in
// src/components/sections, a line in src/components/PageBuilder.astro. See README.
export const sections = [hero, textSection, mediaText, cardGrid, cta, faq, postList]
