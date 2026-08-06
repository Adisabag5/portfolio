export interface ProjectLink {
  readonly label: string;
  readonly url: string;
  readonly icon: 'github' | 'external-link';
}

export interface ProjectSection {
  readonly heading: string;
  readonly body: readonly string[];
}

export interface UpcomingProject {
  readonly name: string;
  readonly tagline: string;
  readonly stage: string;
  readonly progress: number;
  readonly stack: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly name: string;

  readonly tagline: string;

  readonly summary: string;
  readonly year: string;
  readonly role: string;

  readonly featured: boolean;

  readonly stack: readonly string[];
  readonly links: readonly ProjectLink[];

  readonly cover?: string;
  readonly highlights: readonly string[];
  readonly sections: readonly ProjectSection[];
}
