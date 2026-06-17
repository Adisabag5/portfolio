import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';
import { CONTACT_INFO, ContactInfo } from '../../../core/contact/contact-info';

const TEST_CONTACT: ContactInfo = {
  email: 'test@example.com',
  phoneDisplay: '050-000-0000',
  phoneE164: '+972500000000',
  location: 'Test City',
  linkedInUrl: 'https://linkedin.test/in/x',
};

describe('Footer', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [{ provide: CONTACT_INFO, useValue: TEST_CONTACT }],
    });
  });

  it('renders the brand, links and the copyright line', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-brand')).toBeTruthy();
    expect(el.querySelectorAll('.footer-links a').length).toBe(4);
    expect(el.querySelector('.footer-bottom')?.textContent).toContain('© 2026 Adi Sabag');
  });
});
