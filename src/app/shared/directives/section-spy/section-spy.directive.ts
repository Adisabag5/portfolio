import { Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollService } from '../../../core/scroll.service';

/**
 * Reports its host id (passed as `appSectionSpy="<id>"`) to the ScrollService
 * while the host sits in the viewport's middle band. Lives on the stable
 * section wrapper — which is always in the DOM — so the anchor target exists
 * and scroll-spy works even before the section's `@defer` content has loaded.
 * Browser-only via afterNextRender.
 */
@Directive({
  selector: '[appSectionSpy]',
})
export class SectionSpy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly scroll = inject(ScrollService);

  readonly sectionId = input.required<string>({ alias: 'appSectionSpy' });

  constructor() {
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) {
        return;
      }

      const id = this.sectionId();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.scroll.setActive(id);
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
      );

      observer.observe(this.host.nativeElement);
    });
  }
}
