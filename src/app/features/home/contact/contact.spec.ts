import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();
  });

  it('renders the heading and lead', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.contact')).toBeTruthy();
    expect(el.querySelector('.contact-title')?.textContent).toContain("Let's talk.");
    expect(el.querySelector('.contact-lead')?.textContent).toContain('front-end roles');
  });

  it('renders the four channel links', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const links = el.querySelectorAll('.contact-link');
    expect(links.length).toBe(4);
    expect(el.querySelector('.contact-link-gmail')?.getAttribute('href')).toBe(
      'mailto:adisabag5@gmail.com',
    );
    expect(el.querySelector('.contact-link-whatsapp')?.getAttribute('href')).toBe(
      'https://wa.me/972527021356',
    );
  });
});
