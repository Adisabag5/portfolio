import { ActivatedRouteSnapshot, Routes } from '@angular/router';

const projectTitle = async (route: ActivatedRouteSnapshot) => {
  const { PROJECTS } = await import('./core/projects.data');
  const slug = route.paramMap.get('slug');
  return PROJECTS.find((project) => project.slug === slug)?.name ?? 'Project not found';
};

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'work',
    title: 'Work',
    loadComponent: () => import('./features/work/work').then((m) => m.Work),
  },
  {
    path: 'projects',
    title: 'Projects',
    loadComponent: () => import('./features/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'projects/:slug',
    title: projectTitle,
    loadComponent: () =>
      import('./features/project-detail/project-detail').then((m) => m.ProjectDetail),
  },
  {
    path: 'contact',
    title: 'Contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: '404',
    title: 'Page not found',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
  {
    path: '**',
    title: 'Page not found',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
