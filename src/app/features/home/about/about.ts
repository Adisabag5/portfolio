import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Reveal } from '../../../shared/directives/reveal/reveal.directive';
import { Icon, IconName } from '../../../shared/components/icon/icon';
import { ContactService } from '../../../core/contact/contact.service';

interface Detail {
  readonly icon: IconName;
  readonly label: string;
  readonly href?: string;
  readonly external?: boolean;
}

interface Tool {
  readonly name: string;
  readonly src: string;
}

@Component({
  selector: 'app-about',
  imports: [Reveal, Icon],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly contact = inject(ContactService);

  protected readonly details: readonly Detail[] = [
    { icon: 'location', label: this.contact.location },
    { icon: 'phone', label: this.contact.phoneDisplay, href: this.contact.telHref },
    { icon: 'mail', label: this.contact.email, href: this.contact.mailtoHref },
    { icon: 'linkedin', label: 'LinkedIn', href: this.contact.linkedInUrl, external: true },
  ];

  protected readonly tools: readonly Tool[] = [
    { name: 'Angular', src: 'logos/angular.svg' },
    { name: 'TypeScript', src: 'logos/typescript.svg' },
    { name: 'RxJS', src: 'logos/rxjs.svg' },
    { name: 'Sass', src: 'logos/sass.svg' },
    { name: 'Node.js', src: 'logos/nodejs.svg' },
    { name: 'Express', src: 'logos/express.svg' },
    { name: 'Java', src: 'logos/java.svg' },
    { name: 'MySQL', src: 'logos/mysql.svg' },
    { name: 'Git', src: 'logos/git.svg' },
    { name: 'Jenkins', src: 'logos/jenkins.svg' },
    { name: 'AWS', src: 'logos/aws.svg' },
    { name: 'Postman', src: 'logos/postman.svg' },
    { name: 'Linux', src: 'logos/linux.svg' },
  ];
}
