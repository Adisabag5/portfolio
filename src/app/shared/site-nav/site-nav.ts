import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ScrollService } from '../../core/scroll.service';
import { Brand } from '../brand/brand';
import { Icon } from '../icon/icon';

interface NavLink {
  readonly label: string;
  readonly path: string;
  /** `/` would match every route, so only it needs an exact comparison. */
  readonly exact?: boolean;
}

@Component({
  selector: 'app-site-nav',
  imports: [Brand, Icon, RouterLink, RouterLinkActive],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteNav {
  protected readonly scroll = inject(ScrollService);

  protected readonly links: readonly NavLink[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Work', path: '/work' },
    // non-exact, so it stays lit on /projects/:slug too
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
  ];

  protected readonly cvUrl = 'Adi-Sabag-CV.pdf';
}
