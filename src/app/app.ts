import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { SiteNav } from './shared/site-nav/site-nav';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteNav, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly router = inject(Router);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  constructor() {
    afterNextRender(() => {
      let armed = this.router.navigated;
      this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
        if (!armed) {
          armed = true;
          return;
        }
        this.main().nativeElement.focus({ preventScroll: true });
      });
    });
  }
}
