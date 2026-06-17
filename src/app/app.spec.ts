import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { CONTACT_INFO, ContactInfo } from './core/contact/contact-info';

const TEST_CONTACT: ContactInfo = {
  email: 'test@example.com',
  phoneDisplay: '050-000-0000',
  phoneE164: '+972500000000',
  location: 'Test City',
  linkedInUrl: 'https://linkedin.test/in/x',
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), { provide: CONTACT_INFO, useValue: TEST_CONTACT }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
