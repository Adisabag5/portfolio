import { TestBed } from '@angular/core/testing';
import { ProjectsService } from './projects.service';
import { PROJECTS } from './projects.data';

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjectsService);
  });

  it('exposes every project in authored order', () => {
    expect(service.all().length).toBe(PROJECTS.length);
    expect(service.all()[0]?.slug).toBe(PROJECTS[0]?.slug);
  });

  it('narrows to featured projects only', () => {
    const featured = service.featured();

    expect(featured.length).toBeGreaterThan(0);
    expect(featured.every((project) => project.featured)).toBe(true);
  });

  it('finds a project by slug, and nothing for an unknown one', () => {
    expect(service.bySlug('portfolio')?.name).toBe('This Portfolio');
    expect(service.bySlug('does-not-exist')).toBeUndefined();
  });

  it('wraps around when asking for the next project', () => {
    const first = PROJECTS[0];
    const last = PROJECTS[PROJECTS.length - 1];

    expect(service.nextAfter(first!.slug)?.slug).toBe(PROJECTS[1]?.slug);
    expect(service.nextAfter(last!.slug)?.slug).toBe(first!.slug);
    expect(service.nextAfter('does-not-exist')).toBeUndefined();
  });

  it('maps known tech names to a local logo, case-insensitively', () => {
    expect(service.logoFor('Angular')).toBe('logos/angular.svg');
    expect(service.logoFor('node.js')).toBe('logos/nodejs.svg');
    expect(service.logoFor('SCSS')).toBe('logos/sass.svg');
    expect(service.logoFor('Vitest')).toBeUndefined();
  });

  it('keeps every slug unique so routes cannot collide', () => {
    const slugs = PROJECTS.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
