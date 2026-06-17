import { TestBed } from '@angular/core/testing';
import { About } from './about';
import { CONTACT_INFO, ContactInfo } from '../../../core/contact/contact-info';

const TEST_CONTACT: ContactInfo = {
  email: 'test@example.com',
  phoneDisplay: '050-000-0000',
  phoneE164: '+972500000000',
  location: 'Test City',
  linkedInUrl: 'https://linkedin.test/in/x',
};

describe('About', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
      providers: [{ provide: CONTACT_INFO, useValue: TEST_CONTACT }],
    }).compileComponents();
  });

  it('renders the heading and lead copy', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.about')).toBeTruthy();
    expect(el.querySelector('.about-title')?.textContent).toContain('idea to deploy.');
    expect(el.querySelector('.about-lead')?.textContent).toContain('Angular');
  });

  it('renders the four contact details (from config) and 13 toolbox logos', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.detail').length).toBe(4);
    expect(el.querySelector('a.detail[href="mailto:test@example.com"]')).toBeTruthy();
    expect(el.querySelector('.detail')?.textContent).toContain('Test City');

    const logos = el.querySelectorAll('.toolbox-logo');
    expect(logos.length).toBe(13);
    expect(logos[0].getAttribute('alt')).toBe('Angular');
  });
});
