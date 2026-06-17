# CLAUDE.md — Angular project

Project conventions for this Angular workspace (Angular 21+, standalone, Vite + Vitest).
Lives at the repo root so it only loads for Angular work.

## Architecture
- **Standalone only.** No NgModules, ever.
- **Zoneless.** Bootstrap with `provideZonelessChangeDetection()`. Do **not** depend on
  zone.js. Never use `setTimeout` / `requestAnimationFrame` tricks to force change
  detection — drive every UI update through signals.
- Components are signal-driven. Set `changeDetection: ChangeDetectionStrategy.OnPush`
  explicitly for clarity and forward-compat.
- Bootstrap via `bootstrapApplication(App, appConfig)`; providers live in `app.config.ts`.

## Reactivity
- Use `signal` / `computed` / `effect` for all local and shared state.
- Prefer signals over RxJS for state. Use RxJS only for genuine event streams or complex
  async, and bridge into the component with `toSignal()`.
- Inputs: `input()` / `input.required()`. Outputs: `output()`. Queries: `viewChild()` /
  `contentChild()`. **No** `@Input` / `@Output` / `@ViewChild` decorators.

## Dependency injection
- Always use the `inject()` function. **Never** constructor-parameter injection.

## State management
- The state approach (plain service signals, a facade, a store, etc.) is a **per-project**
  decision — pick what each app needs; nothing is imposed here.
- Whatever you choose: expose state as `readonly` signals (`.asReadonly()` + `computed()`)
  and mutate only through explicit methods — never expose a writable signal.

## Structure — core / features / shared
```
src/app/
  core/        # app-wide singletons: config, interceptors, guards, root services
  features/    # one folder per feature; lazy-loaded; owns its components (+ any state/data access it needs)
  shared/      # dumb, reusable components/directives/pipes — no feature dependencies
```
- Lazy-load features with `loadComponent` / `loadChildren` and route-level `providers`.
- **Lazy-load is mandatory, not optional.** Nothing renders until it's needed.
- Use barrel `index.ts` files sparingly (public surface of a feature/shared only).

## Lazy loading & on-scroll rendering
- **A page never renders all its sections at once.** Each section of a scrolling page is
  wrapped in `@defer (on viewport)` with a `@placeholder`, so its code chunk and DOM load
  only when the user scrolls it into view. This is a hard rule for every multi-section page.
- The first (above-the-fold) block may add `prefetch on idle` so its chunk is ready without
  blocking first paint.
- Each `@defer` block must have a `@placeholder` (a sized skeleton) to reserve layout and
  give the viewport trigger something to observe.
- Anything that must react to a section appearing (e.g. scroll-spy) lives in a directive on
  the section itself, so it wires up when that section lazily renders — never a one-shot
  query from a parent.

## Templates
- **New control flow only:** `@if` / `@for` / `@switch`. Never `*ngIf` / `*ngFor`.
  Every `@for` must have a `track`.
- Bind signals directly in templates; avoid the `async` pipe where a signal does the job.
- **No raw inline `<svg>` in feature templates.** Every icon/logo goes through the shared
  `app-icon` component, referenced by `name` (e.g. `<app-icon name="download" />`). The SVG
  markup lives only inside the icon component, keeping section templates clean.

## Styling
- SCSS. Design tokens (colors, type, spacing, radii, shadows) live in a **single**
  `src/styles/_tokens.scss` as CSS custom properties — never duplicate token values.
- Component styles reference `var(--token)`; no hardcoded hex, px spacing, or shadows.

## Testing
- Vitest. Co-locate `*.spec.ts`. Cover service/state logic; smoke-test components.

## TypeScript
- `strict: true`, plus `noImplicitOverride`, `noPropertyAccessFromIndexSignature`,
  `noImplicitReturns`, `noFallthroughCasesInSwitch`.
- Angular: `strictTemplates: true`, `strictInjectionParameters: true`.

## Tooling & enforcement
- **angular-eslint + stylelint + prettier**, enforced by **husky** `pre-commit` running
  **lint-staged**. A commit that fails lint/format is rejected.
- `angular.json` schematics defaults: `style: scss`, `changeDetection: OnPush`.
- Key ESLint rules to keep on: `@angular-eslint/prefer-inject`,
  `@angular-eslint/prefer-standalone`,
  `@angular-eslint/prefer-on-push-component-change-detection`,
  `@angular-eslint/use-lifecycle-interface`,
  template `@angular-eslint/template/prefer-control-flow`.

## Naming
- **Angular 21 flat naming — no `.component` suffix.** A component lives in
  `<name>.ts` / `<name>.html` / `<name>.scss`; the class is `<Name>` (no `Component`
  suffix). e.g. `hero.ts` → `export class Hero`, selector `app-hero`.
- Files: kebab-case. Services `*.service.ts`, directives `*.directive.ts`, pipes `*.pipe.ts`.
- Component selectors: project prefix (e.g. `app-`), kebab-case.
- **No BEM / no double characters in class names.** CSS class names are plain single-dash
  kebab-case (`hero-inner`, `nav-link`, `tile-angular`) — never `block__element` or
  `block--modifier`. One flat, readable name per element.
- **TypeScript identifiers are camelCase** (`cvUrl`, `activeId`, `navLinks`). Types/classes
  are PascalCase. (CSS custom-property tokens keep their required `--token` syntax.)
- Each shared item gets its own folder under `shared/<type>/<name>/`
  (`shared/components/icon/`, `shared/directives/reveal/`) — never loose files in `shared/`.
