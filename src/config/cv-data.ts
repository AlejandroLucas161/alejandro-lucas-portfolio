export type SocialPlatform =
  | 'linkedin'
  | 'github'
  | 'email'
  | 'whatsapp'
  | 'x'
  | 'instagram'
  | 'youtube'
  | 'website';

export type AvailabilityStatus =
  | 'available'
  | 'open_to_offers'
  | 'not_available'
  | 'freelance_only';

export type SocialLink = Readonly<{
  platform: SocialPlatform;
  /** Etiqueta por defecto si falta clave en i18n (`footer.social.*`). */
  label?: string;
  href: string;
}>;

export type CvStackCategoryId =
  | 'frontend'
  | 'quality'
  | 'ai'
  | 'design'
  | 'collaboration';

export type CvStack = Readonly<{
  frontend: readonly string[];
  quality: readonly string[];
  ai: readonly string[];
  design?: readonly string[];
  collaboration: readonly string[];
  governance?: readonly string[];
  [category: string]: readonly string[] | undefined;
}>;

/** Orden de grupos en la sección de stack (copy en i18n `stack.groups.*`). */
export const STACK_CATEGORY_ORDER = [
  'frontend',
  'quality',
  'ai',
  'design',
  'collaboration',
] as const satisfies readonly CvStackCategoryId[];

/** Orden de tarjetas en `experience.*` (i18n). */
export const EXPERIENCE_ORDER = [
  'metafar',
  'librodepases',
  'startup_usa',
] as const;

export type ExperienceKey = (typeof EXPERIENCE_ORDER)[number];

/** Orden de recomendaciones (copy en i18n `recommendations.items.*`). */
export const RECOMMENDATION_ORDER = [
  'florencia',
  'carlos',
  'hermes',
  'marianella',
] as const;

export type RecommendationKey = (typeof RECOMMENDATION_ORDER)[number];

export type EngineeringPrincipleIcon = 'shield' | 'zap' | 'box';

export type EngineeringPrincipleDef = Readonly<{
  id: 'immutability' | 'performance' | 'atomic';
  icon: EngineeringPrincipleIcon;
}>;

export type WorkflowStepIcon = 'search' | 'box' | 'shield' | 'rocket';

export type WorkflowStepDef = Readonly<{
  id: 'discovery' | 'atomic_dev' | 'sentinel_audit' | 'delivery';
  icon: WorkflowStepIcon;
}>;

/** Orden fijo para principios (copy en i18n `principles.*`). */
export const ENGINEERING_PRINCIPLES: readonly EngineeringPrincipleDef[] = [
  { id: 'immutability', icon: 'shield' },
  { id: 'performance', icon: 'zap' },
  { id: 'atomic', icon: 'box' },
] as const;

/** Pasos de workflow (copy en i18n `workflow.*`). */
export const WORKFLOW_STEPS: readonly WorkflowStepDef[] = [
  { id: 'discovery', icon: 'search' },
  { id: 'atomic_dev', icon: 'box' },
  { id: 'sentinel_audit', icon: 'shield' },
  { id: 'delivery', icon: 'rocket' },
] as const;

export type CvData = Readonly<{
  name: string;
  role: string;
  yearsOfExperience: number;
  contact: Readonly<{
    email: string;
    linkedin: string;
    linkedinRecommendations: string;
    github: string;
    /** E.164 sin +: código país + móvil AR (549…) */
    phoneE164: string;
    whatsapp: string;
  }>;
  /** Clave i18n `location.*` — ciudad / región. */
  locationKey: 'buenos_aires';
  socials: readonly SocialLink[];
  availability: Readonly<{
    status: AvailabilityStatus;
    note?: string;
  }>;
  stack: CvStack;
}>;

export const CV_DATA = {
  name: 'Alejandro Lucas',
  role: 'Senior Frontend Engineer',
  yearsOfExperience: 5,
  contact: {
    email: 'alejandrolucas161@gmail.com',
    linkedin: 'https://www.linkedin.com/in/alejandrolucas161/',
    linkedinRecommendations:
      'https://www.linkedin.com/in/alejandrolucas161/details/recommendations/',
    github: 'https://github.com/AlejandroLucas161',
    phoneE164: '5491123913985',
    whatsapp: 'https://wa.me/5491123913985',
  },
  locationKey: 'buenos_aires',
  socials: [
    {
      platform: 'linkedin',
      href: 'https://www.linkedin.com/in/alejandrolucas161/',
    },
    {
      platform: 'github',
      href: 'https://github.com/AlejandroLucas161',
    },
    {
      platform: 'email',
      href: 'mailto:alejandrolucas161@gmail.com',
    },
    {
      platform: 'whatsapp',
      href: 'https://wa.me/5491123913985',
    },
  ],
  availability: {
    status: 'not_available',
  },
  stack: {
    /** Claves para `stack.skills.*` en i18n (misma lista en todos los idiomas). */
    frontend: [
      'react',
      'nextjs',
      'typescript',
      'tailwind',
      'zustand',
      'react_query',
      'i18n',
      'react_native',
    ],
    quality: [
      'testing_library',
      'jest',
      'playwright',
      'a11y',
      'performance',
      'sentry',
      'ci_cd',
    ],
    ai: ['cursor', 'claude_code'],
    design: ['figma', 'atomic_design', 'shadcn', 'storybook'],
    collaboration: [
      'scrum',
      'jira',
      'trello',
      'github',
      'gitlab',
      'bitbucket',
    ],
    governance: ['SonarQube', 'Sentinel (Jira + branches)'],
  },
} as const satisfies CvData;
