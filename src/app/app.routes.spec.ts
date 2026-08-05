import { ActivatedRouteSnapshot, ResolveFn, Route } from '@angular/router';
import { routes } from './app.routes';
import { PROJECTS } from './core/projects.data';

const paths = routes.map((r) => r.path);

function snapshotWithSlug(slug: string): ActivatedRouteSnapshot {
  return { paramMap: new Map([['slug', slug]]) } as unknown as ActivatedRouteSnapshot;
}

async function resolveTitle(route: Route, slug: string) {
  const fn = route.title as ResolveFn<string>;
  return await (fn(snapshotWithSlug(slug), {} as never) as Promise<string>);
}

describe('app routes', () => {
  it('declares every page exactly once, with the wildcard last', () => {
    expect(paths).toEqual(['', 'work', 'projects', 'projects/:slug', 'contact', '404', '**']);
    expect(paths.at(-1)).toBe('**');
  });

  it('lazy-loads every route rather than importing components eagerly', () => {
    for (const route of routes) {
      expect(typeof route.loadComponent).toBe('function');
    }
  });

  it('resolves each lazy component to a real class', async () => {
    for (const route of routes) {
      const loaded = await (route.loadComponent as () => Promise<unknown>)();
      expect(loaded).toBeTruthy();
      expect(typeof loaded).toBe('function');
    }
  });

  it('leaves the home route untitled so the brand strategy supplies the default', () => {
    expect(routes.find((r) => r.path === '')?.title).toBeUndefined();
  });

  it('titles pages without repeating the brand suffix', () => {
    expect(routes.find((r) => r.path === 'work')?.title).toBe('Work');
    expect(routes.find((r) => r.path === 'projects')?.title).toBe('Projects');
    expect(routes.find((r) => r.path === 'contact')?.title).toBe('Contact');
    expect(routes.find((r) => r.path === '**')?.title).toBe('Page not found');
  });

  it('resolves a project title from its slug', async () => {
    const detail = routes.find((r) => r.path === 'projects/:slug')!;
    const first = PROJECTS[0]!;

    expect(await resolveTitle(detail, first.slug)).toBe(first.name);
  });

  it('falls back to a not-found title for an unknown slug', async () => {
    const detail = routes.find((r) => r.path === 'projects/:slug')!;

    expect(await resolveTitle(detail, 'no-such-project')).toBe('Project not found');
  });
});
