import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { ProjectsService } from './core/projects.service';

/**
 * One route per page, each lazily loaded. Route-level code-splitting is the
 * unit here — nothing renders until it is navigated to.
 */
export const routes: Routes = [
  {
    path: '',
    // Without an explicit title the router leaves whatever the previous
    // route set, so coming back from a project would keep its name.
    title: 'Adi Sabag — Full-Stack Developer',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'work',
    title: 'Work — Adi Sabag',
    loadComponent: () => import('./features/work/work').then((m) => m.Work),
  },
  {
    path: 'projects',
    title: 'Projects — Adi Sabag',
    loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
  },
  {
    // `slug` binds straight into the component's input (withComponentInputBinding).
    path: 'projects/:slug',
    title: (route: ActivatedRouteSnapshot) => {
      const project = inject(ProjectsService).bySlug(route.paramMap.get('slug') ?? '');
      return project ? `${project.name} — Adi Sabag` : 'Project not found — Adi Sabag';
    },
    loadComponent: () =>
      import('./features/project-detail/project-detail').then((m) => m.ProjectDetail),
  },
  {
    path: 'contact',
    title: 'Contact — Adi Sabag',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    title: 'Page not found — Adi Sabag',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
