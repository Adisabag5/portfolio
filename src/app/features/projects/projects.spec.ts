import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Projects } from './projects';
import { PROJECTS } from '../../core/projects.data';

describe('Projects', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the heading and one card per project', async () => {
    const fixture = TestBed.createComponent(Projects);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.projects-title')?.textContent).toContain("Things I've built.");
    expect(el.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);
  });
});
