import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Fades + rises an element into view the first time it crosses into the
 * viewport. Styling lives in global `[appReveal]` rules; this just toggles
 * the `is-visible` class via IntersectionObserver (browser-only, SSR-safe).
 */
@Directive({
  selector: '[appReveal]',
})
export class Reveal {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const el = this.host.nativeElement;

      if (!('IntersectionObserver' in window)) {
        el.classList.add('is-visible');
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 },
      );

      observer.observe(el);
    });
  }
}
