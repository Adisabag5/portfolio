import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal/reveal.directive';
import { ProjectCard } from '../../shared/project-card/project-card';
import { ProjectsService } from '../../core/projects.service';

@Component({
  selector: 'app-projects',
  imports: [Reveal, ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  private readonly projects = inject(ProjectsService);

  protected readonly all = this.projects.all;
}
