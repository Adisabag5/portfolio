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
    expect(service.logoFor('tanstack query')).toBe('logos/tanstack-query.svg');
    expect(service.logoFor('Tailwind CSS')).toBe('logos/tailwind.svg');
  });

  it('returns nothing for a technology that has no mark of its own', () => {
    expect(service.logoFor('Canvas 2D')).toBeUndefined();
    expect(service.logoFor('Zustand')).toBeUndefined();
    expect(service.logoFor('Tone.js')).toBeUndefined();
  });

  it('keeps every slug unique so routes cannot collide', () => {
    const slugs = PROJECTS.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });
});

describe('projects data integrity', () => {
  it('gives every project the fields the cards and detail page render', () => {
    for (const project of PROJECTS) {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
      expect(project.name.length).toBeGreaterThan(0);
      expect(project.tagline.length).toBeGreaterThan(0);
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.sections.length).toBeGreaterThan(0);
    }
  });

  it('points every outbound link at https', () => {
    const bad = PROJECTS.flatMap((p) => p.links)
      .map((l) => l.url)
      .filter((url) => !url.startsWith('https://'));

    expect(bad).toEqual([]);
  });

  it('keeps cover paths relative so they resolve against the deployed base href', () => {
    const covers = PROJECTS.map((p) => p.cover).filter((c): c is string => !!c);

    for (const cover of covers) {
      expect(cover.startsWith('/')).toBe(false);
      expect(cover).toMatch(/\.(png|jpg|jpeg|webp|avif)$/);
    }
  });

  it('features enough projects to fill the home teaser', () => {
    expect(PROJECTS.filter((p) => p.featured).length).toBeGreaterThanOrEqual(2);
  });
});
