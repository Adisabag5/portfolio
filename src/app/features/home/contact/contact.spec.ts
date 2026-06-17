import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';
import { CONTACT_INFO, ContactInfo } from '../../../core/contact/contact-info';

const TEST_CONTACT: ContactInfo = {
  email: 'test@example.com',
  phoneDisplay: '050-000-0000',
  phoneE164: '+972500000000',
  location: 'Test City',
  linkedInUrl: 'https://linkedin.test/in/x',
};

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [{ provide: CONTACT_INFO, useValue: TEST_CONTACT }],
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

  it('builds the four channel links from config', async () => {
    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const links = el.querySelectorAll('.contact-link');
    expect(links.length).toBe(4);
    expect(el.querySelector('.contact-link-gmail')?.getAttribute('href')).toBe(
      'mailto:test@example.com',
    );
    expect(el.querySelector('.contact-link-whatsapp')?.getAttribute('href')).toBe(
      'https://wa.me/972500000000',
    );
  });
});
