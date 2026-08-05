import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Reveal } from './reveal.directive';

@Component({
  imports: [Reveal],
  template: `<div appReveal>content</div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {}

type ObserverCallback = (entries: { isIntersecting: boolean; target: Element }[]) => void;

describe('Reveal directive', () => {
  let callback: ObserverCallback;
  let observed: Element[];
  let unobserved: Element[];
  let disconnected: number;
  const original = globalThis.IntersectionObserver;

  beforeEach(() => {
    observed = [];
    unobserved = [];
    disconnected = 0;

    class FakeObserver {
      constructor(cb: ObserverCallback) {
        callback = cb;
      }
      observe(el: Element) {
        observed.push(el);
      }
      unobserve(el: Element) {
        unobserved.push(el);
      }
      disconnect() {
        disconnected++;
      }
      takeRecords() {
        return [];
      }
    }

    globalThis.IntersectionObserver = FakeObserver as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    globalThis.IntersectionObserver = original;
  });

  it('observes its host and leaves it hidden until it intersects', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement.querySelector('[appReveal]') as HTMLElement;

    expect(observed).toEqual([el]);
    expect(el.classList.contains('is-visible')).toBe(false);
  });

  it('reveals the host once, then stops observing it', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement.querySelector('[appReveal]') as HTMLElement;

    callback([{ isIntersecting: true, target: el }]);

    expect(el.classList.contains('is-visible')).toBe(true);
    expect(unobserved).toEqual([el]);
  });

  it('does not reveal while the host is out of view', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement.querySelector('[appReveal]') as HTMLElement;

    callback([{ isIntersecting: false, target: el }]);

    expect(el.classList.contains('is-visible')).toBe(false);
    expect(unobserved).toEqual([]);
  });

  it('disconnects the observer when the host is destroyed', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    fixture.destroy();

    expect(disconnected).toBe(1);
  });
});
