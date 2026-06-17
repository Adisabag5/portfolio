import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollService } from '../../../core/scroll.service';
import { Brand } from '../brand/brand';
import { Icon } from '../icon/icon';

interface NavLink {
  readonly id: string;
  readonly label: string;
}

@Component({
  selector: 'app-site-nav',
  imports: [Brand, Icon],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteNav {
  protected readonly scroll = inject(ScrollService);

  protected readonly links: readonly NavLink[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ];

  protected readonly cvUrl = 'Adi-Sabag-CV.pdf';
}
