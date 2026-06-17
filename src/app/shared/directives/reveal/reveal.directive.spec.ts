import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Reveal } from './reveal.directive';

@Component({
  imports: [Reveal],
  template: `<div appReveal>content</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

describe('Reveal directive', () => {
  it('attaches to a host element without error', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement.querySelector('[appReveal]');
    expect(el).toBeTruthy();
  });
});
