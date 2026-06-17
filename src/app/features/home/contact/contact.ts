import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../../shared/directives/reveal/reveal.directive';
import { Icon, IconName } from '../../../shared/components/icon/icon';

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
  protected readonly channels: readonly Channel[] = [
    {
      key: 'linkedin',
      name: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/adi-sabag',
      external: true,
    },
    { key: 'gmail', name: 'Gmail', icon: 'gmail', href: 'mailto:adisabag5@gmail.com' },
    {
      key: 'whatsapp',
      name: 'WhatsApp',
      icon: 'whatsapp',
      href: 'https://wa.me/972527021356',
      external: true,
    },
    { key: 'call', name: 'Call', icon: 'phone-call', href: 'tel:+972527021356' },
  ];
}
