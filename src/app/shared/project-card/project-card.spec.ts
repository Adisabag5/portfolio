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
    const el = await render(base);

    expect(el.querySelectorAll('.card-stack .tag:not(.tag-more)').length).toBe(4);
    expect(el.querySelector('.tag-more')?.textContent).toContain('+2');
  });

  it('shows no overflow chip when the stack fits', async () => {
    const el = await render({ ...base, stack: ['Angular'] });

    expect(el.querySelector('.tag-more')).toBeNull();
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
