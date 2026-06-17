import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../../shared/directives/reveal/reveal.directive';
import { Icon } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Reveal, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
