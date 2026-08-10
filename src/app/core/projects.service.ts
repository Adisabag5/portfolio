import { Injectable, computed, signal } from '@angular/core';
import { Project, UpcomingProject } from './project.model';
import { PROJECTS, UPCOMING } from './projects.data';

const STACK_LOGOS: Readonly<Record<string, string>> = {
  angular: 'angular.svg',
  typescript: 'typescript.svg',
  'node.js': 'nodejs.svg',
  express: 'express.svg',
  nestjs: 'nestjs.svg',
  mysql: 'mysql.svg',
  postgresql: 'postgresql.svg',
  rxjs: 'rxjs.svg',
  scss: 'sass.svg',
  sass: 'sass.svg',
  react: 'react.svg',
  vite: 'vite.svg',
  'tanstack query': 'tanstack-query.svg',
  'tailwind css': 'tailwind.svg',
  vitest: 'vitest.svg',
  playwright: 'playwright.svg',
  docker: 'docker.svg',
  aws: 'aws.svg',
  git: 'git.svg',
  jenkins: 'jenkins.svg',
  java: 'java.svg',
  linux: 'linux.svg',
  postman: 'postman.svg',
};

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly projects = signal<readonly Project[]>(PROJECTS);
  private readonly upcomingProjects = signal<readonly UpcomingProject[]>(UPCOMING);

  readonly all = this.projects.asReadonly();
  readonly upcoming = this.upcomingProjects.asReadonly();
  readonly featured = computed(() => this.all().filter((project) => project.featured));

  bySlug(slug: string): Project | undefined {
    return this.all().find((project) => project.slug === slug);
  }

  nextAfter(slug: string): Project | undefined {
    const list = this.all();
    const index = list.findIndex((project) => project.slug === slug);
    return index === -1 ? undefined : list[(index + 1) % list.length];
  }

  logoFor(tech: string): string | undefined {
    const file = STACK_LOGOS[tech.toLowerCase()];
    return file ? `logos/${file}` : undefined;
  }
}
