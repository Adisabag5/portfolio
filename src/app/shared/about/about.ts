import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../reveal/reveal.directive';
import { Icon, IconName } from '../icon/icon';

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
  protected readonly details: readonly Detail[] = [
    { icon: 'location', label: 'Tel Aviv, Israel' },
    { icon: 'phone', label: '052-702-1356', href: 'tel:+972527021356' },
    { icon: 'mail', label: 'adisabag5@gmail.com', href: 'mailto:adisabag5@gmail.com' },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/adi-sabag',
      external: true,
    },
  ];

  protected readonly tools: readonly Tool[] = [
    { name: 'Angular', src: 'logos/angular.svg' },
    { name: 'React', src: 'logos/react.svg' },
    { name: 'TypeScript', src: 'logos/typescript.svg' },
    { name: 'RxJS', src: 'logos/rxjs.svg' },
    { name: 'Sass', src: 'logos/sass.svg' },
    { name: 'Node.js', src: 'logos/nodejs.svg' },
    { name: 'NestJS', src: 'logos/nestjs.svg' },
    { name: 'Express', src: 'logos/express.svg' },
    { name: 'MySQL', src: 'logos/mysql.svg' },
    { name: 'PostgreSQL', src: 'logos/postgresql.svg' },
    { name: 'Docker', src: 'logos/docker.svg' },
    { name: 'AWS', src: 'logos/aws.svg' },
    { name: 'Git', src: 'logos/git.svg' },
    { name: 'Jenkins', src: 'logos/jenkins.svg' },
    { name: 'Playwright', src: 'logos/playwright.svg' },
    { name: 'Postman', src: 'logos/postman.svg' },
    { name: 'Linux', src: 'logos/linux.svg' },
  ];
}
