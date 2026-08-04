import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon/icon';
import { Reveal } from '../../shared/reveal/reveal.directive';
import { ProjectsService } from '../../core/projects.service';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink, Icon, Reveal],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetail {
  private readonly projects = inject(ProjectsService);

  readonly slug = input.required<string>();

  protected readonly project = computed(() => this.projects.bySlug(this.slug()));
  protected readonly next = computed(() => this.projects.nextAfter(this.slug()));

  protected readonly stack = computed(() =>
    (this.project()?.stack ?? []).map((label) => ({
      label,
      logo: this.projects.logoFor(label),
    })),
  );
}
