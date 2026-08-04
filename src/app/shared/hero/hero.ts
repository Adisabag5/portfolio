import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../reveal/reveal.directive';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Reveal, Icon, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
