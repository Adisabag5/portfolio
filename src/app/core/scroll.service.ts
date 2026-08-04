import { Injectable, afterNextRender, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly scrollY = signal(0);

  readonly scrolled = computed(() => this.scrollY() > 8);

  constructor() {
    afterNextRender(() => {
      const onScroll = () => this.scrollY.set(window.scrollY);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    });
  }
}
