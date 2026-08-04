import { Project } from './project.model';

/**
 * ============================================================================
 * PROJECT CONTENT — the file to edit.
 *
 * `portfolio` below is real and written up properly; treat it as the worked
 * example of how much depth a detail page expects.
 *
 * The three entries after it are PLACEHOLDERS. They exist to exercise the
 * layout (missing cover, missing live link, long name, long stack) and are
 * meant to be replaced wholesale with real work — nothing else in the app
 * needs to change when they are.
 *
 * Order here is the order shown on /projects.
 * ============================================================================
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'portfolio',
    name: 'This Portfolio',
    tagline: 'A zoneless Angular 21 site where every section loads on scroll.',
    summary:
      'A personal site built as a real engineering exercise rather than a template drop. Angular 21, fully standalone and zoneless, with every page section code-split behind its own viewport trigger and the entire site prerendered to static HTML at build time.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: 'projects/portfolio.png',
    stack: ['Angular', 'TypeScript', 'SCSS', 'Vitest'],
    links: [
      { label: 'View source', url: 'https://github.com/adisabag', icon: 'github' },
      { label: 'Live site', url: 'https://adisabag.dev', icon: 'external-link' },
    ],
    highlights: [
      'Zero zone.js — every UI update is driven by signals',
      'Each section ships its own chunk, loaded on scroll',
      'Fully prerendered: no client fetch on first paint',
      'Single token file drives every colour, space and shadow',
    ],
    sections: [
      {
        heading: 'Why zoneless',
        body: [
          'Angular has shipped signals for long enough that zone.js has become optional rather than foundational. Bootstrapping with provideZonelessChangeDetection() removes roughly 35KB of runtime from the bundle, but the more interesting gain is architectural: without a change-detection net underneath, every piece of state has to be explicit about how it updates.',
          'In practice that meant no setTimeout tricks to nudge the view and no manual markForCheck calls. Scroll position, the active nav section and the reveal-on-scroll state are all signals; the templates bind to them directly and the framework does the rest.',
        ],
      },
      {
        heading: 'Loading a section at a time',
        body: [
          'A portfolio is one long scrolling page, which normally means shipping every section to every visitor whether or not they reach the footer. Here each section sits inside its own @defer (on viewport) block with a sized skeleton placeholder, so its JavaScript chunk and its DOM are both created only when the section is about to be seen.',
          'The subtlety is anchor links. If #contact does not exist in the DOM yet, clicking the nav does nothing. The fix was to keep a stable wrapper element carrying the id and the scroll-spy directive, and defer only the contents. Anchors resolve immediately; the section itself still arrives lazily.',
        ],
      },
      {
        heading: 'One source of truth for design',
        body: [
          'Every colour, radius, shadow and spacing step lives once, as a CSS custom property, in a single tokens file. Component stylesheets are forbidden from containing a hex value or a hardcoded pixel gap — they reference var(--token) or they do not ship.',
          'That discipline sounds bureaucratic on a site this size, but it is what makes a later change cheap. Retheming the entire site is an edit to one file rather than a search across thirty stylesheets.',
        ],
      },
      {
        heading: 'Rendering strategy',
        body: [
          'The site is prerendered at build time and hydrated on the client with event replay, so interactions that happen before hydration finishes are not dropped. First paint is static HTML with no data fetching in front of it.',
        ],
      },
    ],
  },

  /* ----------------------- PLACEHOLDERS — replace ------------------------ */

  {
    slug: 'realtime-delivery-tracking',
    name: 'Realtime Delivery Tracking',
    tagline: 'Live GPS tracking and dispatch for a last-mile delivery fleet.',
    summary:
      'Placeholder entry. A dispatch console showing live courier positions on a map, with route assignment, delivery state transitions and customer-facing tracking links. This one deliberately has no public live URL, to show how the layout handles a repo-only project.',
    year: '2025',
    role: 'Full-stack',
    featured: true,
    stack: ['Angular', 'RxJS', 'Node.js', 'Express', 'MySQL'],
    links: [{ label: 'View source', url: 'https://github.com/adisabag', icon: 'github' }],
    highlights: [
      'Sub-second position updates over a socket channel',
      'Optimistic state transitions with server reconciliation',
      'Map rendering kept off the main thread',
    ],
    sections: [
      {
        heading: 'The problem',
        body: [
          'Placeholder copy. Describe the situation before the project existed — who was underserved, what was slow or manual, and what made it worth building.',
          'Two or three paragraphs is the right weight here. The detail page is designed for genuine depth, not a README paste.',
        ],
      },
      {
        heading: 'Architecture',
        body: [
          'Placeholder copy. Describe how the pieces fit together and, more usefully, which alternatives were considered and rejected. The reasoning is the part worth reading.',
        ],
      },
      {
        heading: 'What was hard',
        body: [
          'Placeholder copy. The most valuable section on any case study. Name the thing that did not work the first time and what the fix taught you.',
        ],
      },
    ],
  },
  {
    slug: 'design-system-component-library',
    name: 'Design System & Component Library',
    tagline: 'A themeable component library shared across four product teams.',
    summary:
      'Placeholder entry, carrying a deliberately long name and a heavy stack list so the card grid and the detail header can be checked against their worst case rather than their best.',
    year: '2024',
    role: 'Front-end architecture',
    featured: true,
    stack: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'Jenkins', 'Git', 'Postman'],
    links: [
      { label: 'View source', url: 'https://github.com/adisabag', icon: 'github' },
      { label: 'Storybook', url: 'https://example.com', icon: 'external-link' },
    ],
    highlights: [
      'Adopted by four teams without a migration freeze',
      'Theming driven entirely by custom properties',
      'Visual regression suite gating every release',
    ],
    sections: [
      {
        heading: 'Scope',
        body: [
          'Placeholder copy. What the library covers, and just as importantly what it deliberately does not.',
        ],
      },
      {
        heading: 'Adoption',
        body: [
          'Placeholder copy. Shipping a library is the easy half; getting teams to move onto it is the real work. Describe how that went.',
        ],
      },
    ],
  },
  {
    slug: 'open-source-cli-toolkit',
    name: 'CLI Toolkit',
    tagline: 'A small command-line tool for scaffolding typed API clients.',
    summary:
      'Placeholder entry with no cover image, so the monogram fallback panel can be seen in the grid alongside cards that do have artwork.',
    year: '2023',
    role: 'Maintainer',
    featured: false,
    stack: ['Node.js', 'TypeScript'],
    links: [{ label: 'View source', url: 'https://github.com/adisabag', icon: 'github' }],
    highlights: ['Zero runtime dependencies', 'Generates fully typed clients from an OpenAPI spec'],
    sections: [
      {
        heading: 'Motivation',
        body: ['Placeholder copy. Why this existed and what it replaced.'],
      },
    ],
  },
];
