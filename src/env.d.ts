/// <reference types="astro/client" />
/// <reference types="@sanity/astro/module" />

declare namespace App {
  interface Locals {
    /** True when an editor opened the site from the Studio's Presentation tool. */
    draftMode: boolean
  }
}
