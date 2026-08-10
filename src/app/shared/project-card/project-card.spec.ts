import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectCard } from './project-card';
import { Project } from '../../core/project.model';

const base: Project = {
  slug: 'demo-project',
  name: 'Demo Project',
  tagline: 'A tagline.',
  summary: 'A summary.',
  year: '2026',
  role: 'Builder',
  featured: true,
  stack: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'Node.js', 'MySQL'],
  links: [],
  highlights: [],
  sections: [],
};

async function render(project: Project) {
  const fixture = TestBed.createComponent(ProjectCard);
  fixture.componentRef.setInput('project', project);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('links to the project and renders its headline copy', async () => {
    const el = await render(base);

    expect(el.querySelector('a.card')?.getAttribute('href')).toBe('/projects/demo-project');
    expect(el.querySelector('.card-name')?.textContent).toContain('Demo Project');
    expect(el.querySelector('.card-tagline')?.textContent).toContain('A tagline.');
  });

  it('caps the visible stack and counts the overflow', async () => {
    const el = await render({
      ...base,
      stack: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'Node.js', 'MySQL', 'Git', 'AWS'],
    });

    expect(el.querySelectorAll('.stack-chip:not(.is-more)').length).toBe(6);
    expect(el.querySelector('.is-more')?.textContent).toContain('+2');
  });

  it('shows no overflow chip when the stack fits', async () => {
    const el = await render({ ...base, stack: ['Angular'] });

    expect(el.querySelector('.is-more')).toBeNull();
  });

  it('shows a named icon for a mapped technology', async () => {
    const el = await render({ ...base, stack: ['Angular'] });
    const chip = el.querySelector('.stack-chip')!;
    const icon = chip.querySelector('.stack-icon')!;

    expect(icon.getAttribute('src')).toBe('logos/angular.svg');
    expect(icon.getAttribute('alt')).toBe('Angular');
    expect(chip.getAttribute('title')).toBe('Angular');
  });

  it('falls back to a text chip when a technology has no mark', async () => {
    const el = await render({ ...base, stack: ['Canvas 2D'] });
    const chip = el.querySelector('.stack-chip')!;

    expect(chip.querySelector('.stack-icon')).toBeNull();
    expect(chip.classList.contains('is-text')).toBe(true);
    expect(chip.textContent?.trim()).toBe('Canvas 2D');
  });

  it('falls back to a monogram when there is no cover', async () => {
    const el = await render(base);

    expect(el.querySelector('.card-cover')).toBeNull();
    expect(el.querySelector('.card-monogram')?.textContent?.trim()).toBe('DP');
  });

  it('renders the cover image when one is provided', async () => {
    const el = await render({ ...base, cover: 'projects/demo.png' });

    expect(el.querySelector('.card-monogram')).toBeNull();
    expect(el.querySelector('.card-cover')?.getAttribute('src')).toBe('projects/demo.png');
  });
});
