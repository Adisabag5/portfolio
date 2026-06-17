import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionSpy } from '../../shared/directives/section-spy/section-spy.directive';
import { Hero } from './hero/hero';
import { About } from './about/about';
import { Work } from './work/work';
import { Contact } from './contact/contact';

@Component({
  selector: 'app-home',
  imports: [SectionSpy, Hero, About, Work, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
