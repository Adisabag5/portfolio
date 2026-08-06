import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { UpcomingProject } from '../../core/project.model';

@Component({
  selector: 'app-coming-soon',
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComingSoon {
  readonly projects = input.required<readonly UpcomingProject[]>();

  protected readonly items = computed(() =>
    this.projects().map((project) => ({
      ...project,
      progress: Math.min(100, Math.max(0, Math.round(project.progress))),
    })),
  );
}
