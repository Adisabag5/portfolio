import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../core/project.model';
import { ProjectsService } from '../../core/projects.service';

const VISIBLE_STACK = 6;

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  private readonly projects = inject(ProjectsService);

  readonly project = input.required<Project>();

  protected readonly initials = computed(() =>
    this.project()
      .name.split(' ')
      .filter((word) => /[a-z]/i.test(word))
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase(),
  );

  protected readonly visibleStack = computed(() =>
    this.project()
      .stack.slice(0, VISIBLE_STACK)
      .map((label) => ({ label, logo: this.projects.logoFor(label) })),
  );

  protected readonly hiddenStackCount = computed(() =>
    Math.max(0, this.project().stack.length - VISIBLE_STACK),
  );
}
