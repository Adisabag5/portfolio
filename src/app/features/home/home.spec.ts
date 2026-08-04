import { DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('renders the hero eagerly, holding both lower blocks behind placeholders', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-hero')).toBeTruthy();
    expect(el.querySelectorAll('.section-skeleton').length).toBe(2);
    expect(el.querySelector('app-about')).toBeNull();
    expect(el.querySelector('app-projects-teaser')).toBeNull();
  });

  it('lazily renders About, then the projects teaser, in that order', async () => {
    const fixture = TestBed.createComponent(Home);
    const [aboutBlock, teaserBlock] = await fixture.getDeferBlocks();

    await aboutBlock.render(DeferBlockState.Complete);
    expect(fixture.nativeElement.querySelector('app-about')).toBeTruthy();

    await teaserBlock.render(DeferBlockState.Complete);
    expect(fixture.nativeElement.querySelector('app-projects-teaser')).toBeTruthy();

    // About sits between the hero and the projects teaser
    const order = [...fixture.nativeElement.querySelectorAll('app-hero, app-about, app-projects-teaser')].map(
      (e: Element) => e.tagName.toLowerCase(),
    );
    expect(order).toEqual(['app-hero', 'app-about', 'app-projects-teaser']);
  });
});
