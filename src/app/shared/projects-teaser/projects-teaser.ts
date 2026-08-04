import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';
import { Reveal } from '../reveal/reveal.directive';
import { ProjectCard } from '../project-card/project-card';
import { ProjectsService } from '../../core/projects.service';

/**
 * The featured slice of the catalogue, shown on the home page so the work is
 * visible to someone who never leaves the landing page.
 */
@Component({
  selector: 'app-projects-teaser',
  imports: [RouterLink, Icon, Reveal, ProjectCard],
  templateUrl: './projects-teaser.html',
  styleUrl: './projects-teaser.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsTeaser {
  private readonly projects = inject(ProjectsService);

  protected readonly featured = this.projects.featured;
}
