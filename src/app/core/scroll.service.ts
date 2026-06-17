import { Injectable, afterNextRender, computed, signal } from '@angular/core';

/**
 * App-wide scroll state, exposed as readonly signals so the UI stays
 * signal-driven (no zone.js, no manual change detection).
 *
 * - `scrolled`  → true once the page has moved off the very top; the sticky
 *   header uses this to switch from transparent to frosted.
 * - `activeId`  → id of the section currently in view, for the nav scroll-spy.
 */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly scrollY = signal(0);
  private readonly activeSection = signal('home');

  readonly scrolled = computed(() => this.scrollY() > 8);
  readonly activeId = this.activeSection.asReadonly();

  constructor() {
    // Browser-only: afterNextRender never runs during SSR.
    afterNextRender(() => {
      const onScroll = () => this.scrollY.set(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    });
  }

  setActive(id: string): void {
    this.activeSection.set(id);
  }
}
