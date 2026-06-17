import { TestBed } from '@angular/core/testing';
import { Footer } from './footer';

describe('Footer', () => {
  it('renders the brand, links and the copyright line', async () => {
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-brand')).toBeTruthy();
    expect(el.querySelectorAll('.footer-links a').length).toBe(4);
    expect(el.querySelector('.footer-bottom')?.textContent).toContain('© 2026 Adi Sabag');
  });
});
