# Motion and animation

There is no single animation tool for every site. Pick what fits each project's design, using
the options below. Whatever you pick, the rules in this file apply, so animation never costs
PageSpeed points.

## The strict rule: never hide the first screen

**Nothing visible in the first screen of a page starts hidden.** No `opacity: 0`,
`visibility: hidden`, `display: none`, `clip-path` that covers it, or `scale(0)` on anything the
visitor sees before scrolling, on phone or desktop. That's usually the header and the first section
(hero heading, text, buttons, image).

**Why:** Google measures when the largest thing in the first screen appears (Largest Contentful
Paint, LCP). If the hero fades in from invisible, the page counts as unfinished until the fade
ends. A 0.8 second fade after the script loads can push LCP past 2.5 seconds and drop the
Performance score by 10 points or more. Search ranking uses the same measure.

**What's allowed in the first screen:**
- A small movement with the content already visible: start at `opacity: 1` and slide 16 to 24px
  into place (`transform` only). The content counts as painted at once.
- Motion on purely decorative pieces (a background shape, a line, a gradient).
- Hover and click effects.
- Everything below the first screen can fade, slide and stagger freely.

**For agents, when a person asks for something like "fade in the hero" or "animate the headline on load":**
1. Say what it costs: hiding the first screen and fading it in makes the page measure as slow
   and can drop the PageSpeed score by 10 or more points.
2. Offer the alternatives above (a slide with the content visible, motion on decorative pieces,
   or the fade on the sections below).
3. Build the hidden-start version only if the person still wants it after hearing the cost, and
   log it in the project's decision log as their call.

## Motion already in the starter

- **Scroll reveal:** sections after the first fade and rise in as they reach the screen; list
  items follow one by one; images settle from 97% scale (`src/components/Motion.astro`, styles in
  `global.css`). Only sections still below the screen at load are hidden, so the first screen
  never is. Off in the Studio preview and for "reduce motion".
- **Page transitions:** a 0.25s cross-fade between pages with CSS view transitions, the header
  staying put. No JavaScript; browsers without support just change page.
- **FAQ:** answers slide open and closed; the plus turns into a minus.
- **Hovers:** buttons swap colours; every text link shifts colour, set by `--link-color` and
  `--link-hover-color` in `global.css` (no underline effects). Links in body text keep a still
  underline so they don't rely on colour alone.
- **Demo only** (removed when a build starts): the hero helix (`SymbioteGraphic.astro`), goo
  tendrils that lash out from Inverted sections (`GooEdge.astro`) and the rising liquid fill on
  buttons (`src/styles/demo.css`). All CSS, no JavaScript.

## Other rules

- **Animate only `transform` and `opacity`.** Animating `width`, `height`, `top`, `left` or
  `margin` re-lays out the page every frame (janky) and can count as layout shift.
  - **Exception: things that open on click**, like an FAQ item or a menu. Height changes there are
    fine: Lighthouse doesn't click, and Google ignores shifts right after a person's own click or tap.
    For a smooth FAQ, use `interpolate-size: allow-keywords` with a transition on
    `details::details-content`, or the `grid-template-rows: 0fr` to `1fr` method.
- **Respect "reduce motion".** Wrap motion in `@media (prefers-reduced-motion: no-preference)`,
  or check `matchMedia('(prefers-reduced-motion: reduce)')` in scripts and skip it.
- **Content shows even if a script fails.** Hidden start states apply only once the script runs
  (for example, the script adds a class to `<html>`, and the CSS hides elements only under it).
- **Load a library only where it's used.** Import it in the `<script>` of the component that
  needs it; Astro then bundles it only for pages with that component. Never add it to the layout
  "just in case".
- **No animation in the Studio preview.** In draft mode (`Astro.locals.draftMode`) skip the
  script or show everything at once, so editors see the content while they edit.
- **Check the score after adding motion.** A change that drops a score below the targets in
  `docs/performance.md` isn't done.

## Options: pick what fits the project

From lightest to heaviest. Start at the top and move down only when the design needs it.

| Option | Good for | JavaScript sent (compressed, rough) |
|---|---|---|
| **CSS transitions and keyframes** | Hover, focus, menus, FAQ open and close, simple loops | 0 |
| **CSS scroll-driven animations** (`animation-timeline: view()`) | Fade or slide in on scroll, progress bars, parallax touches. Browsers without support just show the content | 0 |
| **Small reveal script** (`data-animate="fade-up"` plus an IntersectionObserver that adds a class) | Reveal presets with stagger, counters. Like Webflow IX3 presets | about 1 KB |
| **View Transitions** (CSS `@view-transition`, or Astro's `<ClientRouter />`) | Smooth fades or morphs between pages | 0 (CSS) to a few KB (Astro router) |
| **Motion** (motion.dev) | Springy, physics-like animation, scroll-linked effects, with a light API | about 3 to 18 KB, by what you import |
| **GSAP** with ScrollTrigger, SplitText | Pinned sections, scroll-scrubbed timelines, horizontal scroll, split-text headings, long sequences. What Webflow IX3 runs on; free, plugins included | about 35 to 40 KB, plus each plugin |
| **Lottie** (dotLottie) | Illustrations animated in After Effects | 60 KB or more, plus each animation file. Use sparingly, lazy load, never in the first screen |

For GSAP patterns, see gsap.com/docs (ScrollTrigger, SplitText and `gsap.matchMedia` for reduced motion).

## Sliders and smooth scroll (only when the design has them)

These are the usual picks, not defaults. Add them only when a page has the element.

- **Sliders: Swiper.** Import only the modules used (e.g. Navigation, Pagination), not the full
  bundle: roughly 15 KB with a couple of modules, 45 KB or more for everything. Load it only in
  the slider component. Images in slides after the first are `loading="lazy"`. If the slider is
  in the first screen, its first slide must be visible before Swiper starts (no hidden start).
  For a simple row of cards that scrolls sideways, CSS `scroll-snap` needs no library at all.
- **Smooth scroll: Lenis.** About 4 KB. Turn it off when "reduce motion" is on. With GSAP
  ScrollTrigger, connect them (`lenis.on('scroll', ScrollTrigger.update)`) so they stay in sync.
  Check that anchor links, the skip link and keyboard scrolling still work.

## Picking for a project

During the design scan ("Building from a design" in `AGENTS.md`), list the motion in the design
(Figma prototypes can be read with Figma's MCP) and choose the lightest option that does each
one. Write the choice in the project's docs, with the reason. Mixed is fine: CSS for hovers, the
reveal script for scroll, GSAP for one pinned section on one page.
