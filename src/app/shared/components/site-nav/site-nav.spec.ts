import { TestBed } from '@angular/core/testing';
import { SiteNav } from './site-nav';

describe('SiteNav', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteNav],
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
      'About',
      'Work',
      'Contact',
    ]);
    expect(el.querySelector('.nav-cv')?.getAttribute('href')).toBe('Adi-Sabag-CV.pdf');
  });

  it('marks Home active by default', async () => {
    const fixture = TestBed.createComponent(SiteNav);
    await fixture.whenStable();
    const active = fixture.nativeElement.querySelector('.nav-link.is-active');
    expect(active?.textContent?.trim()).toBe('Home');
  });
});
