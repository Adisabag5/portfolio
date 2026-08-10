import { TestBed } from '@angular/core/testing';
import { Brand } from './brand';

describe('Brand', () => {
  it('renders the weave mark and the name', async () => {
    const fixture = TestBed.createComponent(Brand);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.brand-mark')).toBeTruthy();
    expect(el.querySelector('.brand-name')?.textContent?.trim()).toBe('Adi Sabag');
  });

  it('keeps the mark decorative, with no letterform text of its own', async () => {
    const fixture = TestBed.createComponent(Brand);
    await fixture.whenStable();
    const mark = fixture.nativeElement.querySelector('.brand-mark') as HTMLElement;

    expect(mark.getAttribute('aria-hidden')).toBe('true');
    expect(mark.textContent?.trim()).toBe('');
  });
});
