import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the brand, links and the copyright line', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-brand')).toBeTruthy();
    expect(el.querySelectorAll('.footer-links a').length).toBe(4);
    expect(el.querySelector('.footer-bottom')?.textContent).toContain('© 2026 Adi Sabag');
  });

  it('routes internal links and sends LinkedIn out in a new tab', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('.footer-links a'));
    expect(links.map((l) => l.getAttribute('href'))).toEqual([
      '/work',
      '/projects',
      '/contact',
      'https://www.linkedin.com/in/adi-sabag',
    ]);

    const linkedin = links.at(-1);
    expect(linkedin?.getAttribute('target')).toBe('_blank');
    expect(linkedin?.getAttribute('rel')).toBe('noopener');
  });
});
