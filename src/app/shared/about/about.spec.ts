import { TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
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

  it('renders the four contact details', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('.detail').length).toBe(4);
    expect(el.querySelector('a.detail[href="mailto:adisabag5@gmail.com"]')).toBeTruthy();
    expect(el.querySelector('.detail')?.textContent).toContain('Tel Aviv, Israel');
  });

  it('gives every toolbox logo a named asset, led by Angular', async () => {
    const fixture = TestBed.createComponent(About);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const logos = Array.from(el.querySelectorAll('.toolbox-logo'));
    const unnamed = logos.filter((logo) => !logo.getAttribute('alt'));
    const offPath = logos.filter(
      (logo) => !/^logos\/[a-z0-9-]+\.svg$/.test(logo.getAttribute('src') ?? ''),
    );

    expect(logos.length).toBeGreaterThan(8);
    expect(unnamed).toEqual([]);
    expect(offPath).toEqual([]);
    expect(logos[0].getAttribute('alt')).toBe('Angular');
  });
});
