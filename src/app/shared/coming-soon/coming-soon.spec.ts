import { TestBed } from '@angular/core/testing';
import { UpcomingProject } from '../../core/project.model';
import { ComingSoon } from './coming-soon';

const ITEM: UpcomingProject = {
  name: 'Something New',
  tagline: 'A short line about it.',
  stage: 'In build',
  progress: 60,
  stack: ['Angular', 'TypeScript'],
};

async function render(projects: readonly UpcomingProject[]) {
  const fixture = TestBed.createComponent(ComingSoon);
  fixture.componentRef.setInput('projects', projects);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ComingSoon', () => {
  it('renders a card per upcoming project with its stage and stack', async () => {
    const el = await render([ITEM]);

    expect(el.querySelectorAll('.upcoming-card').length).toBe(1);
    expect(el.querySelector('.upcoming-name')?.textContent).toBe('Something New');
    expect(el.querySelector('.upcoming-stage')?.textContent?.trim()).toBe('In build');
    expect(Array.from(el.querySelectorAll('.tag')).map((t) => t.textContent?.trim())).toEqual([
      'Angular',
      'TypeScript',
    ]);
  });

  it('exposes the progress bar to assistive tech and sizes the fill to match', async () => {
    const el = await render([ITEM]);
    const track = el.querySelector('.upcoming-track')!;
    const fill = el.querySelector<HTMLElement>('.upcoming-fill')!;

    expect(track.getAttribute('role')).toBe('progressbar');
    expect(track.getAttribute('aria-valuenow')).toBe('60');
    expect(track.getAttribute('aria-valuemin')).toBe('0');
    expect(track.getAttribute('aria-valuemax')).toBe('100');
    expect(track.getAttribute('aria-label')).toBe('Something New — In build');
    expect(fill.style.width).toBe('60%');
  });

  it('clamps out-of-range progress instead of overflowing the track', async () => {
    const el = await render([
      { ...ITEM, name: 'Over', progress: 140 },
      { ...ITEM, name: 'Under', progress: -20 },
      { ...ITEM, name: 'Fractional', progress: 33.6 },
    ]);

    const values = Array.from(el.querySelectorAll('.upcoming-track')).map((t) =>
      t.getAttribute('aria-valuenow'),
    );

    expect(values).toEqual(['100', '0', '34']);
  });

  it('omits the stack row when a project lists no stack', async () => {
    const el = await render([{ ...ITEM, stack: [] }]);

    expect(el.querySelector('.upcoming-stack')).toBeNull();
  });
});
