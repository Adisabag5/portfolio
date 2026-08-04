import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Brand } from '../brand/brand';

interface FooterLink {
  readonly label: string;
  /** Internal links route; external ones open in a new tab. */
  readonly path?: string;
  readonly href?: string;
}

@Component({
  selector: 'app-footer',
  imports: [Brand, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly links: readonly FooterLink[] = [
    { label: 'Work', path: '/work' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/adi-sabag' },
  ];
}
