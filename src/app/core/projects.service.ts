import { Injectable, computed, signal } from '@angular/core';
import { Project } from './project.model';
import { PROJECTS } from './projects.data';

/**
 * Tech display name → logo file already sitting in `public/logos/`.
 * Anything missing here simply renders as a text chip.
 */
const STACK_LOGOS: Readonly<Record<string, string>> = {
  angular: 'angular.svg',
  typescript: 'typescript.svg',
  'node.js': 'nodejs.svg',
  express: 'express.svg',
  mysql: 'mysql.svg',
  rxjs: 'rxjs.svg',
  scss: 'sass.svg',
  sass: 'sass.svg',
  aws: 'aws.svg',
  git: 'git.svg',
  jenkins: 'jenkins.svg',
  java: 'java.svg',
  linux: 'linux.svg',
  postman: 'postman.svg',
};

/**
 * Read access to the project catalogue. The content is static and known at
 * build time, so this is a lookup surface rather than a store — but it is the
 * single seam every component goes through, which is what keeps a future move
 * to a live source (a CMS, the GitHub API) contained to this file.
 */
@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly projects = signal<readonly Project[]>(PROJECTS);

  readonly all = this.projects.asReadonly();
  readonly featured = computed(() => this.all().filter((project) => project.featured));

  bySlug(slug: string): Project | undefined {
    return this.all().find((project) => project.slug === slug);
  }

  /** The entry after `slug`, wrapping around — powers "next project". */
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
