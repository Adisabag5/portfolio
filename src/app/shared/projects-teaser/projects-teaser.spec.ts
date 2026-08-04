import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectsTeaser } from './projects-teaser';
import { PROJECTS } from '../../core/projects.data';

describe('ProjectsTeaser', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsTeaser],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders only the featured projects, with a link to the full list', async () => {
    const fixture = TestBed.createComponent(ProjectsTeaser);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const featuredCount = PROJECTS.filter((project) => project.featured).length;

    expect(el.querySelector('.teaser-title')?.textContent).toContain('Selected work.');
    expect(el.querySelectorAll('app-project-card').length).toBe(featuredCount);
    expect(el.querySelectorAll('app-project-card').length).toBeLessThan(PROJECTS.length);
    expect(el.querySelector('.teaser-all')?.getAttribute('href')).toBe('/projects');
  });
});
