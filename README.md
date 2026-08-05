# Adi Sabag — Portfolio

Personal site for a full-stack developer in Tel Aviv. Built as an engineering exercise rather than a template drop: Angular 21, fully standalone and zoneless, every page code-split behind its own route and prerendered to static HTML at build time.

**Stack** — Angular 21 · TypeScript (strict) · SCSS · Vitest · prerendered to static HTML

---

## Run it

```bash
npm install
npm start
```

| | |
|---|---|
| `npm start` | dev server on `:4200` |
| `npm run build` | production build + prerender → `dist/portfolio-site/browser/` |
| `npm test` | Vitest |
| `npm run lint` | ESLint + Angular template rules |

---

## Structure

The tree is exactly two levels deep. No folder under `core`, `features` or `shared` contains another folder.

```
src/app/
  core/        services, data, models — no components
  features/    one folder per routed page
  shared/      one folder per reusable component or directive
```

A folder's name matches the file and the class inside it: `features/projects/projects.ts` exports `Projects` with selector `app-projects`.

Pages hold no sub-components. The hero belongs to the home page conceptually, but it lives in `shared/hero/` — nesting it under `home/` would put the depth of the tree at the mercy of page composition.

## Routes

| Route | Page |
|---|---|
| `/` | Hero, about, selected work |
| `/work` | Experience timeline |
| `/projects` | Project index |
| `/projects/:slug` | Project case study |
| `/contact` | Contact |
| `*` | Not found |

---

## Architecture decisions

**Zoneless.** Bootstrapped with `provideZonelessChangeDetection()`. Dropping zone.js removes ~35KB of runtime, but the real gain is architectural — with no change-detection net underneath, every piece of state has to be explicit about how it updates. Scroll position and reveal-on-scroll are signals; templates bind to them directly. No `setTimeout` nudges, no manual `markForCheck`.

**The route is the unit of code-splitting.** Every page is lazily loaded via `loadComponent`; nothing ships until it is navigated to. `@defer (on viewport)` is reserved for blocks *below the fold within* a page — the about and selected-work sections on the home page, a case study's deep-dive. Once a route's chunk has loaded, deferring its only section buys nothing.

**Static output, incrementally hydrated.** All eight routes render to finished HTML at build time, including one per project via `getPrerenderParams`. The build emits `dist/portfolio-site/browser/` and nothing else — there is no Node server to run, because every route is known at compile time and the site fetches no data at runtime. Hydration uses event replay so interactions landing before it completes aren't dropped, and incremental hydration keeps `@defer` blocks in the prerendered markup instead of shipping empty skeletons to crawlers.

**Progressive enhancement over decoration.** The scroll-reveal animation is scoped behind a `.js` class set before first paint. Without JavaScript the prerendered HTML renders fully visible rather than at `opacity: 0` waiting for an observer that will never run.

**Content is typed, not authored in markup.** Project case studies are structured data — `{ heading, body: string[] }` — not markdown or HTML strings. No parser dependency, no sanitizer, and every case study keeps the same visual rhythm regardless of who wrote the copy. Adding a project means editing `core/projects.data.ts` and nothing else.

**One source of truth for design.** Every colour, radius, shadow and spacing step is a CSS custom property defined once in `src/styles/_tokens.scss`. Component stylesheets reference `var(--token)` or they don't ship. On a site this size that discipline sounds bureaucratic; it's what makes a retheme one file instead of a search across thirty stylesheets.

**Enforced, not documented.** ESLint (with the Angular template rules), stylelint and Prettier run on every commit through husky and lint-staged. A commit that fails is rejected.

---

## Notes

Vendor-prefixed properties (`-webkit-mask-image`, `-webkit-backdrop-filter`, `-webkit-background-clip`) carry targeted `stylelint-disable-next-line` comments. Safari still needs them; `stylelint --fix` will strip them otherwise, and the breakage is silent. Leave the comments in place.
