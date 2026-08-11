import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { UpcomingProject } from '../../core/project.model';
import { ProjectsService } from '../../core/projects.service';

@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComingSoon {
  private readonly projectsService = inject(ProjectsService);

  readonly projects = input.required<readonly UpcomingProject[]>();

  protected readonly items = computed(() =>
    this.projects().map((project) => ({
      ...project,
      progress: Math.min(100, Math.max(0, Math.round(project.progress))),
      stack: project.stack.map((label) => ({ label, logo: this.projectsService.logoFor(label) })),
    })),
  );
}
