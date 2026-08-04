import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../core/project.model';

/** How many stack chips a card shows before collapsing the rest into "+n". */
const VISIBLE_STACK = 4;

@Component({
  selector: 'app-project-card',
  imports: [RouterLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();

  /** Fallback artwork when a project has no cover image. */
  protected readonly initials = computed(() =>
    this.project()
      .name.split(' ')
      .filter((word) => /[a-z]/i.test(word))
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase(),
  );

  protected readonly visibleStack = computed(() => this.project().stack.slice(0, VISIBLE_STACK));
  protected readonly hiddenStackCount = computed(() =>
    Math.max(0, this.project().stack.length - VISIBLE_STACK),
  );
}
