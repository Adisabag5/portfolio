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
  | 'phone-call';

/**
 * Single home for inline SVGs. Feature templates render `<app-icon name="…" />`
 * instead of pasting raw <svg> markup, keeping section templates clean.
 * Stroke icons inherit `currentColor`; brand logos carry their own fills.
 */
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
