import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteNav } from './site-nav';

describe('SiteNav', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteNav],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the four nav links and the CV button', async () => {
    const fixture = TestBed.createComponent(SiteNav);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const links = el.querySelectorAll('.nav-link');
    expect(links.length).toBe(4);
    expect(Array.from(links).map((l) => l.textContent?.trim())).toEqual([
      'Home',
      'Work',
      'Projects',
      'Contact',
    ]);
    expect(el.querySelector('.nav-cv')?.getAttribute('href')).toBe('Adi-Sabag-CV.pdf');
  });

  it('points every link at its own route, with no /about', async () => {
    const fixture = TestBed.createComponent(SiteNav);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const hrefs = Array.from(el.querySelectorAll('.nav-link')).map((l) => l.getAttribute('href'));
    expect(hrefs).toEqual(['/', '/work', '/projects', '/contact']);
    expect(hrefs).not.toContain('/about');
  });
});
