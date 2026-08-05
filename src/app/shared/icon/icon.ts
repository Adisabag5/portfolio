import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'download'
  | 'arrow-right'
  | 'arrow-left'
  | 'github'
  | 'external-link'
  | 'angular'
  | 'node'
  | 'location'
  | 'phone'
  | 'mail'
  | 'linkedin'
  | 'gmail'
  | 'whatsapp'
  | 'phone-call'
  | 'sun'
  | 'moon';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(24);
}
