import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SectionSpy } from './section-spy.directive';

@Component({
  imports: [SectionSpy],
  template: `<div appSectionSpy="home">content</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('SectionSpy directive', () => {
  it('attaches to its host without error', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[appSectionSpy]')).toBeTruthy();
  });
});
