import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Brand } from '../brand/brand';
import { ContactService } from '../../../core/contact/contact.service';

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
  private readonly contact = inject(ContactService);

  protected readonly links: readonly FooterLink[] = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
    { href: this.contact.linkedInUrl, label: 'LinkedIn', external: true },
  ];
}
