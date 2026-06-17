import { TestBed } from '@angular/core/testing';
import { Brand } from './brand';

describe('Brand', () => {
  it('renders the AS monogram and name', async () => {
    const fixture = TestBed.createComponent(Brand);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.brand-mark')?.textContent?.trim()).toBe('AS');
    expect(el.querySelector('.brand-name')?.textContent?.trim()).toBe('Adi Sabag');
  });
});
