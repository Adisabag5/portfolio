import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Reveal } from '../../../shared/directives/reveal/reveal.directive';
import { Icon, IconName } from '../../../shared/components/icon/icon';
import { ContactService } from '../../../core/contact/contact.service';

interface Channel {
  readonly key: string;
  readonly name: string;
  readonly icon: IconName;
  readonly href: string;
  readonly external?: boolean;
}

@Component({
  selector: 'app-contact',
  imports: [Reveal, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly contact = inject(ContactService);

  protected readonly channels: readonly Channel[] = [
    { key: 'linkedin', name: 'LinkedIn', icon: 'linkedin', href: this.contact.linkedInUrl, external: true },
    { key: 'gmail', name: 'Gmail', icon: 'gmail', href: this.contact.mailtoHref },
    { key: 'whatsapp', name: 'WhatsApp', icon: 'whatsapp', href: this.contact.whatsappHref, external: true },
    { key: 'call', name: 'Call', icon: 'phone-call', href: this.contact.telHref },
  ];
}
