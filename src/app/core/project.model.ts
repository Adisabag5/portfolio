/**
 * Shape of a single portfolio project. Content is authored by hand in
 * `core/projects.data.ts` — there is no CMS and no runtime fetch, so every
 * project page can be prerendered to static HTML at build time.
 */

/** An outbound link on a project (repo, live site, case study, …). */
export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly icon: 'github' | 'external-link';
}

/**
 * One block of the in-depth write-up. Deliberately structured rather than raw
 * HTML or markdown: no sanitizer, no parser dependency, and every project page
 * keeps the same visual rhythm no matter who wrote the copy.
 */
export interface ProjectSection {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface Project {
  /** URL segment — `/projects/<slug>`. Must be unique and kebab-case. */
  readonly slug: string;
  readonly name: string;
  /** One line, used on cards. */
  readonly tagline: string;
  /** A paragraph, used as the lead on the detail page. */
  readonly summary: string;
  readonly year: string;
  readonly role: string;
  /** Featured projects surface in the teaser on the home page. */
  readonly featured: boolean;
  /** Display names; matched to `public/logos/*.svg` where one exists. */
  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];
  /** Path under `public/`. Omit and the card falls back to a monogram panel. */
  readonly cover?: string;
  readonly highlights: readonly string[];
  readonly sections: readonly ProjectSection[];
}
