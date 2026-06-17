import { TestBed } from '@angular/core/testing';
import { DeferBlockState } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();
  });

  it('shows a placeholder before the hero is scrolled into view', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.section-skeleton')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-hero')).toBeNull();
  });

  it('lazily renders the hero section when its defer block resolves', async () => {
    const fixture = TestBed.createComponent(Home);
    const [heroBlock] = await fixture.getDeferBlocks();
    await heroBlock.render(DeferBlockState.Complete);
    expect(fixture.nativeElement.querySelector('app-hero')).toBeTruthy();
  });
});
