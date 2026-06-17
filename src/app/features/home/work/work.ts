import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Reveal } from '../../../shared/directives/reveal/reveal.directive';

interface Role {
  readonly period: string;
  readonly current?: boolean;
  readonly title: string;
  readonly company: string;
  readonly summary: string;
  readonly tags: readonly string[];
}

@Component({
  selector: 'app-work',
  imports: [Reveal],
  templateUrl: './work.html',
  styleUrl: './work.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Work {
  protected readonly roles: readonly Role[] = [
    {
      period: '2024 — Now',
      current: true,
      title: 'Front-End Developer',
      company: 'Pontera · Tel Aviv',
      summary:
        'Architect and ship complex features end-to-end across a large-scale Angular (Nx) monorepo. I set front-end architecture standards, drive domain-driven design and own performance across business domains — and established the Facade pattern as the centralised state layer the whole team now builds on. I lean heavily on Cursor and Claude Code to plan, scaffold and test features at senior velocity.',
      tags: ['Angular', 'Nx', 'Architecture', 'Facade Pattern', 'Domain-Driven', 'AI Workflows'],
    },
    {
      period: '2022 — 2024',
      title: 'Front-End Developer',
      company: 'Browsi · Tel Aviv',
      summary:
        'Owned the architecture and full lifecycle of every company Angular app — designed and built Browsi Display and Browsi Video from scratch: dashboards, reporting systems, admin tools and the REST integrations every client relied on. Integrated Auth0, established UI automation testing and ran the CI/CD pipelines.',
      tags: ['Angular', 'RxJS', 'Architecture', 'Auth0', 'CI/CD'],
    },
    {
      period: '2020 — 2022',
      title: 'Full-Stack Developer',
      company: 'Sendi.io · Tel Aviv',
      summary:
        'Sole engineer behind every company web product — owning architecture across the entire stack: Angular front-ends, Node.js / PHP back-ends, REST API design and MySQL schemas. Built a real-time deliveries platform with live GPS tracking and secure payment processing.',
      tags: ['Angular', 'Node.js', 'Full-Stack', 'REST APIs', 'MySQL', 'Google Maps API'],
    },
  ];
}
