import type { ProfileData } from './types';

export const PROFILE: ProfileData = {
  name: 'Breno Porto',
  greetingSignature: "hello!, i'm breno!",
  terminalPath: '~/breno-porto',
  education: {
    institution: 'UNIFESP',
    degree: {
      en: 'B.Sc. in Computer Science',
      'pt-BR': 'Bacharelado em Ciência da Computação',
    },
    expectedGraduation: {
      en: 'Expected Dec/2028',
      'pt-BR': 'Previsão Dez/2028',
    },
    shortBadge: "UNIFESP · CS '28",
  },
  tagline: {
    en: 'Software Engineering, Machine Learning, and AI Agent Workflows.',
    'pt-BR': 'Engenharia de Software, Machine Learning e Fluxos com Agentes de IA.',
  },
  bio: {
    en: [
      'Computer Science undergraduate at UNIFESP (expected Dec/2028), focused on Software Engineering, Machine Learning, and Spec-Driven Development with AI agents.',
      'I work across systems programming, data pipelines, and statistical modeling—prioritizing modular architecture, automated testing, and clear technical documentation.',
    ],
    'pt-BR': [
      'Graduando em Ciência da Computação pela UNIFESP (previsão Dez/2028), com foco em Engenharia de Software, Machine Learning e Spec-Driven Development com agentes de IA.',
      'Atuo com programação de sistemas, pipelines de dados e modelagem estatística, priorizando arquitetura modular, testes automatizados e documentação técnica clara.',
    ],
  },
  interests: [
    {
      id: 'gaming',
      label: {
        en: 'games',
        'pt-BR': 'jogos',
      },
      detail: {
        en: 'Video games, especially FromSoftware titles (Dark Souls, Elden Ring).',
        'pt-BR': 'Videogames, especialmente títulos da FromSoftware (Dark Souls, Elden Ring).',
      },
    },
    {
      id: 'tennis',
      label: {
        en: 'sports',
        'pt-BR': 'esportes',
      },
      detail: {
        en: 'Regular tennis practice.',
        'pt-BR': 'Prática regular de tênis.',
      },
    },
  ],
  contactNote: {
    en: 'Direct channels for technical discussions and collaborations.',
    'pt-BR': 'Canais diretos para conversas técnicas e colaborações.',
  },
  contact: {
    email: 'brenoppprado@gmail.com',
    githubUrl: 'https://github.com/brenoprato',
    githubDisplay: 'github.com/brenoprato',
    linkedinUrl: 'https://www.linkedin.com/in/breno-porto/',
    linkedinDisplay: 'linkedin.com/in/breno-porto',
  },
};
