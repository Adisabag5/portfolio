import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Project } from '../../core/project.model';
import { PROJECTS } from '../../core/projects.data';
import { ProjectsService } from '../../core/projects.service';
import { ProjectsTeaser } from './projects-teaser';

function project(slug: string, featured: boolean): Project {
  return {
    slug,
    name: slug,
    tagline: 'tagline',
    summary: 'summary',
    year: '2026',
    role: 'role',
    featured,
    stack: [],
    links: [],
    highlights: [],
    sections: [],
  };
}

async function render() {
  const fixture = TestBed.createComponent(ProjectsTeaser);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectsTeaser', () => {
  it('renders every featured project and links to the full list', async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsTeaser],
      providers: [provideRouter([])],
    }).compileComponents();

    const el = await render();
    const featuredCount = PROJECTS.filter((p) => p.featured).length;

    expect(el.querySelector('.teaser-title')?.textContent).toContain('Selected work.');
    expect(el.querySelectorAll('app-project-card').length).toBe(featuredCount);
    expect(el.querySelector('.teaser-all')?.getAttribute('href')).toBe('/projects');
  });

  it('leaves non-featured projects out of the teaser', async () => {
    const all = signal<readonly Project[]>([
      project('shown-one', true),
      project('hidden-one', false),
      project('shown-two', true),
    ]);

    await TestBed.configureTestingModule({
      imports: [ProjectsTeaser],
      providers: [
        provideRouter([]),
        {
          provide: ProjectsService,
          useValue: {
            all: all.asReadonly(),
            featured: () => all().filter((p) => p.featured),
            logoFor: () => undefined,
          },
        },
      ],
    }).compileComponents();

    const el = await render();
    const names = Array.from(el.querySelectorAll('.card-name')).map((n) => n.textContent?.trim());

    expect(names).toEqual(['shown-one', 'shown-two']);
    expect(el.textContent).not.toContain('hidden-one');
  });
});
