import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../../shared/hero/hero';
import { About } from '../../shared/about/about';
import { ProjectsTeaser } from '../../shared/projects-teaser/projects-teaser';

@Component({
  selector: 'app-home',
  imports: [Hero, About, ProjectsTeaser],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
