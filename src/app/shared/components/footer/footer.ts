import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Brand } from '../brand/brand';

interface FooterLink {
  readonly href: string;
  readonly label: string;
  readonly external?: boolean;
}

@Component({
  selector: 'app-footer',
  imports: [Brand],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly links: readonly FooterLink[] = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
    { href: 'https://www.linkedin.com/in/adi-sabag', label: 'LinkedIn', external: true },
  ];
}
