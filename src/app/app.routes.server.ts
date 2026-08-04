import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './core/projects.data';

export const serverRoutes: ServerRoute[] = [
  {
    // A parameterised route can't be enumerated on its own — hand the
    // prerenderer every slug so each project ships as static HTML.
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map((project) => ({ slug: project.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
