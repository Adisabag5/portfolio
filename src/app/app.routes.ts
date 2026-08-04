import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { ProjectsService } from './core/projects.service';

export const routes: Routes = [
  {
    path: '',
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
