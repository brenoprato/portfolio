export type Locale = 'en' | 'pt-BR';

export const TAB_ORDER = ['about', 'projects', 'contact'] as const;
export type TabId = (typeof TAB_ORDER)[number];

export type IntroPhase = 'typing' | 'pause' | 'done';
export type CopyStatus = 'idle' | 'copied' | 'error';
export type ProjectStatus = 'completed' | 'active' | 'archived';

export type LocalizedText = Readonly<Record<Locale, string>>;
export type LocalizedList = Readonly<Record<Locale, readonly string[]>>;

export interface TechnicalPillar {
  readonly id: string;
  readonly index: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly stackLine: string;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly category: LocalizedText;
  readonly year: string;
  readonly status: ProjectStatus;
  readonly summary: LocalizedText;
  readonly highlights: LocalizedList;
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly demoUrl?: string;
}

export interface DataScienceCertificate {
  readonly title: LocalizedText;
  readonly institution: string;
  readonly coursework: LocalizedText;
}

export interface PersonalInterests {
  readonly summary: LocalizedText;
  readonly currentlyPlaying: readonly string[];
}

export interface ProfileData {
  readonly name: string;
  readonly greetingSignature: string;
  readonly terminalPath: string;
  readonly education: {
    readonly institution: string;
    readonly degree: LocalizedText;
    readonly expectedGraduation: LocalizedText;
    readonly shortBadge: string;
    readonly certificate: DataScienceCertificate;
  };
  readonly tagline: LocalizedText;
  readonly bio: LocalizedList;
  readonly interests: PersonalInterests;
  readonly contactNote: LocalizedText;
  readonly contact: {
    readonly email: string;
    readonly githubUrl: string;
    readonly githubDisplay: string;
    readonly linkedinUrl: string;
    readonly linkedinDisplay: string;
  };
}
