import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hero } from './hero';

describe('Hero', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the name, lead and a single View Work CTA', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.hero')).toBeTruthy();
    expect(el.querySelector('.hero-title')?.textContent).toContain('Adi.');
    expect(el.querySelector('.hero-lead')?.textContent).toContain('Tel Aviv');

    const ctas = el.querySelectorAll('.hero-cta a');
    expect(ctas.length).toBe(1);
    expect(ctas[0].textContent?.trim()).toContain('View Work');
    expect(ctas[0].getAttribute('href')).toBe('/work');
  });

  it('renders the four floating tech tiles', async () => {
    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.tile').length).toBe(4);
  });
});
