import { Project, UpcomingProject } from './project.model';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'portfolio',
    name: 'This Portfolio',
    tagline: 'A zoneless Angular 21 site where every section loads on scroll.',
    summary:
      'A personal site built as a real engineering exercise, not a template drop. Angular 21, fully standalone and zoneless, with every page section code-split behind its own viewport trigger and the entire site prerendered to static HTML at build time.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: 'projects/portfolio.jpg',
    stack: ['Angular', 'TypeScript', 'SCSS', 'Vitest'],
    links: [
      { label: 'View source', url: 'https://github.com/adisabag', icon: 'github' },
      { label: 'Live site', url: 'https://adisabag.dev', icon: 'external-link' },
    ],
    highlights: [
      'Zero zone.js, with signals driving every UI update',
      'Each section ships its own chunk, loaded on scroll',
      'Fully prerendered: no client fetch on first paint',
      'Single token file drives every colour, space and shadow',
    ],
    sections: [
      {
        heading: 'Why zoneless',
        body: [
          'Angular has shipped signals for long enough that zone.js is now optional instead of foundational. Bootstrapping with provideZonelessChangeDetection() removes roughly 35KB of runtime from the bundle, but the more interesting gain is architectural: without a change-detection net underneath, every piece of state has to be explicit about how it updates.',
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
          'Every colour, radius, shadow and spacing step lives once, as a CSS custom property, in a single tokens file. Component stylesheets are forbidden from containing a hex value or a hardcoded pixel gap. They reference var(--token) or they do not ship.',
          'That discipline sounds bureaucratic on a site this size, but it is what makes a later change cheap. Retheming the entire site is an edit to one file instead of a search across thirty stylesheets.',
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

  {
    slug: 'pulse',
    name: 'Pulse',
    tagline: 'An 8-track audiovisual step sequencer that runs entirely in the browser.',
    summary:
      'A browser-based drum machine: eight tracks by sixteen steps, synthesised voices with no audio files, per-step pitch, and a live visualizer driven by the same playback that makes the sound. Angular 22, zoneless, with Tone.js quarantined behind a single audio layer.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: 'projects/pulse.jpg',
    stack: [
      'Angular',
      'TypeScript',
      'Tone.js',
      'Canvas 2D',
      'Tailwind CSS',
      'Vitest',
      'Playwright',
    ],
    links: [
      {
        label: 'View source',
        url: 'https://github.com/Adisabag5/visual-sequencer',
        icon: 'github',
      },
      { label: 'Live demo', url: 'https://visual-sequencer.vercel.app/', icon: 'external-link' },
    ],
    highlights: [
      'Tone.js lives in exactly one folder, and everything else sees an interface',
      'Audio scheduled on a lookahead clock, never setInterval or setTimeout',
      'Signal stores own the pattern; components render and emit intent',
      '113 unit tests across 18 files, plus Playwright end-to-end coverage',
    ],
    sections: [
      {
        heading: 'One layer is allowed to know about audio',
        body: [
          'The dependency rule is that everything flows downward, from UI to state, state to audio, audio to core. The strictest part of it is that Tone.js may be imported in exactly one folder. Every other layer talks to an AudioEngine interface with about eight methods on it: unlock, loadPattern, setBpm, audition, play, stop, getSpectrum and onStepTrigger.',
          'That boundary is worth the discipline because a web-audio library is exactly the kind of dependency that leaks. Left alone it ends up imported in a component for one quick call, and then swapping it, testing without it, or rendering the app on a machine that has no AudioContext all become impossible at once.',
        ],
      },
      {
        heading: 'Timing is not a UI problem',
        body: [
          'Nothing schedules sound with setInterval or setTimeout. Both are subject to the same main-thread jitter that makes JavaScript animation stutter, and at 118 BPM a few milliseconds of drift per step is audible almost immediately as a groove that will not sit still.',
          'Instead the engine schedules against the audio clock with a lookahead window, queuing events slightly ahead of when they must sound. The playhead the visitor sees is a consequence of that clock, not a separate animation trying to stay in agreement with it.',
        ],
      },
      {
        heading: 'Stores own the truth, components own the pixels',
        body: [
          'Pattern, transport and selection each live in a signal store that exposes readonly signals and intent methods like toggleStep and setBpm, with no public mutable fields. Components never hold canonical state; they render what the stores say and emit what the visitor did.',
          'Zoneless Angular makes that separation load-bearing instead of stylistic. With no change-detection net underneath, anything not expressed as a signal simply does not update, so the architecture is enforced by whether the app works at all.',
        ],
      },
      {
        heading: 'The visuals are a feature, not decoration',
        body: [
          'The visualizer is Canvas 2D driven by a single requestAnimationFrame loop that pauses when playback is idle. The spectrum bar reads the engine analyser directly and the particle field consumes the same StepTrigger events that fire the voices, so sound and picture cannot drift apart. They are two readings of one source.',
          'Everything persists to localStorage on a debounce, with a schema version on the payload. That version field is the whole reason a stored pattern survives a future change to the data shape instead of being silently discarded on the next visit.',
        ],
      },
    ],
  },

  {
    slug: 'movie-library',
    name: 'Movie Library',
    tagline: 'A TMDB browser where every shareable piece of state lives in the URL.',
    summary:
      'A movie and series browser built on the TMDB API: browse, filter, search, and keep a personal collection that survives a reload. React 19 with a strict split between server state and client state, and any view reproducible from its URL alone.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: 'projects/movie-library.jpg',
    stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Vitest'],
    links: [
      {
        label: 'View source',
        url: 'https://github.com/Adisabag5/movie-library',
        icon: 'github',
      },
      { label: 'Live demo', url: 'https://movie-library-psi.vercel.app/', icon: 'external-link' },
    ],
    highlights: [
      'TanStack Query owns the network; Zustand owns the one thing that is not',
      'Page, filters and search live in the URL, so links and back/forward just work',
      'One queryOptions factory per resource, so a key and its fetcher cannot drift',
      '44 tests at 84% statement coverage, driving the real query and HTTP layers',
    ],
    sections: [
      {
        heading: 'Server state and client state are different problems',
        body: [
          'TanStack Query owns everything that arrives over the network; Zustand owns the one thing that does not, which is the saved collection. Drawing that line first meant there is no hand-rolled useEffect-plus-useState fetching anywhere in the codebase, and no component holding a half-copy of something the cache already knows.',
          'The correctness detail that matters is cache keys. Each resource gets exactly one queryOptions() factory, so its key and its fetcher are written together, once. Before that, the home page and the browse page were fetching the same URL into two different cache entries. It is the kind of bug that never throws; it just quietly doubles your requests.',
        ],
      },
      {
        heading: 'The URL is the state',
        body: [
          'Page, filters and search are all query parameters. A refresh, a back button press or a pasted link all reproduce the same view, because there is no second copy of that state hiding in a component.',
          'Search is the one place where the input is deliberately not purely controlled. A local draft updates on every keystroke so typing stays responsive, while the URL holds only the committed value, written with replace so that searching does not bury the back button under one history entry per character.',
        ],
      },
      {
        heading: 'Working around what TMDB will not do',
        body: [
          'TMDB has no endpoint that does text search and structured filtering at the same time. Rather than pretend otherwise, the app treats them as mutually exclusive modes: once there is a search term it calls /search and visibly disables the filters with an explanation, instead of leaving controls that silently stop mattering.',
          'Genres are a similar story. Movie and TV genre IDs are not the same list. Film has Action as 28, television has Action & Adventure as 10759, and only eight IDs overlap at all. Multiple genres also have to be joined with a pipe instead of a comma, because TMDB reads a comma as AND and would return almost nothing.',
        ],
      },
      {
        heading: 'Failure modes, decided up front',
        body: [
          'The TMDB fetcher takes a required AbortSignal, not an optional one. That is a small type-level decision with a real consequence: an uncancellable request is not something you can accidentally write, so a stale response overwriting a newer one is impossible by construction.',
          'Errors carry their HTTP status on a custom TmdbError, which lets the retry policy tell the difference between "this id does not exist" and "the server is having a bad day". A 404 never retries, a 5xx does. The persisted collection needed the same kind of care: Zustand persist without a migrate function silently wipes stored state the first time a version number moves.',
        ],
      },
      {
        heading: 'Accessibility was measured, not assumed',
        body: [
          'Every colour pair is checked against WCAG AA by measuring it instead of judging by eye, which caught two failures during a rebrand that looked perfectly fine on screen: button text on the accent colour at 3.53, and card titles on paper at 4.43. They ship at 5.17 and 5.76.',
          'The custom controls hide the native inputs instead of replacing them, so semantics, keyboard behaviour and focus all still come from the browser. Animation follows the same instinct: CSS plus a small IntersectionObserver hook, no library. The hook fails open, so a visitor gets un-animated content instead of content that never appears.',
        ],
      },
    ],
  },
];

export const UPCOMING: readonly UpcomingProject[] = [
  {
    name: 'Sourcely',
    tagline: 'Multi-tenant document Q&A that answers from your own files, with citations.',
    stage: 'In build',
    progress: 30,
    stack: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
];
