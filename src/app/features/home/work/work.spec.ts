import { TestBed } from '@angular/core/testing';
import { Work } from './work';

describe('Work', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Work],
    }).compileComponents();
  });

  it('renders the heading and three roles', async () => {
    const fixture = TestBed.createComponent(Work);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.work')).toBeTruthy();
    expect(el.querySelector('.work-title')?.textContent).toContain("Where I've shipped.");
    expect(el.querySelectorAll('.role').length).toBe(3);
  });

  it('marks only the current role and renders its tags', async () => {
    const fixture = TestBed.createComponent(Work);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const current = el.querySelectorAll('.role.is-current');
    expect(current.length).toBe(1);
    expect(current[0].querySelector('.role-dot')).toBeTruthy();
    expect(current[0].querySelector('.role-company')?.textContent).toContain('Pontera');
    expect(current[0].querySelectorAll('.tag').length).toBe(6);
  });
});
