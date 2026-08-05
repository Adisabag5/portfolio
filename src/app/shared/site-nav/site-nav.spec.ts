import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ThemeService } from '../../core/theme.service';
import { SiteNav } from './site-nav';

describe('SiteNav', () => {
  beforeEach(async () => {
    const store = new Map<string, string>();
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => void store.set(key, value),
      },
      configurable: true,
      writable: true,
    });
    Object.defineProperty(window, 'matchMedia', {
      value: () => ({
        matches: false,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
      configurable: true,
      writable: true,
    });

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

  it('flips the theme from the toggle and reflects it in the button state', async () => {
    const fixture = TestBed.createComponent(SiteNav);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toggle = el.querySelector('.theme-toggle') as HTMLButtonElement;

    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(toggle.getAttribute('aria-label')).toBe('Switch to dark theme');

    toggle.click();
    await fixture.whenStable();

    expect(TestBed.inject(ThemeService).theme()).toBe('dark');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Switch to light theme');
  });
});
