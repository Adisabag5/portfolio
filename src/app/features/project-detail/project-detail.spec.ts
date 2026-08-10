import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectDetail } from './project-detail';

async function render(slug: string) {
  const fixture = TestBed.createComponent(ProjectDetail);
  fixture.componentRef.setInput('slug', slug);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('ProjectDetail', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the project matching the slug', async () => {
    const el = await render('portfolio');

    expect(el.querySelector('.detail-title')?.textContent).toContain('This Portfolio');
    expect(el.querySelector('.detail-summary')?.textContent).toContain('Angular 21');
    expect(el.querySelector('.back-link')?.getAttribute('href')).toBe('/projects');
  });

  it('pairs stack entries with a logo only where one exists', async () => {
    const el = await render('pulse');
    const items = [...el.querySelectorAll('.stack-item')];

    const angular = items.find((item) => item.textContent?.includes('Angular'));
    const canvas = items.find((item) => item.textContent?.includes('Canvas 2D'));

    expect(angular?.querySelector('.stack-logo')?.getAttribute('src')).toBe('logos/angular.svg');
    expect(canvas).toBeTruthy();
    expect(canvas?.querySelector('.stack-logo')).toBeNull();
  });

  it('renders outbound links', async () => {
    const el = await render('portfolio');
    const links = [...el.querySelectorAll('.detail-link')];

    expect(links.length).toBeGreaterThan(0);
    expect(links.every((link) => link.getAttribute('rel') === 'noopener')).toBe(true);
  });

  it('shows a not-found state for an unknown slug', async () => {
    const el = await render('nope');

    expect(el.querySelector('.detail')).toBeNull();
    expect(el.querySelector('.not-found-title')?.textContent).toContain('No project here.');
  });
});
