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
    certificate: {
      title: {
        en: 'Data Science Certificate (Sequential Program)',
        'pt-BR': 'Certificado em Ciência de Dados (Curso Sequencial)',
      },
      institution: 'UNIFESP',
      coursework: {
        en: 'Artificial Intelligence · Statistical Inference & Regression · Probability & Statistics · Databases · Data Structures',
        'pt-BR':
          'Inteligência Artificial · Inferência e Análise de Regressão · Probabilidade e Estatística · Banco de Dados · Estruturas de Dados',
      },
    },
  },
  tagline: {
    en: 'Software Engineering, Machine Learning, and AI Agent Workflows.',
    'pt-BR': 'Engenharia de Software, Machine Learning e Fluxos com Agentes de IA.',
  },
  bio: {
    en: [
      "I'm a Computer Science student at UNIFESP (expected Dec/2028) and hold a Data Science Certificate (Sequential Program) from UNIFESP. My main focus is Software Engineering, Machine Learning, and building workflows with AI agents and Spec-Driven Development.",
      'I enjoy building software from solid fundamentals—combining algorithms, data structures, relational databases, and statistical modeling to deliver modular, well-tested, and clearly documented code.',
    ],
    'pt-BR': [
      'Sou estudante de Ciência da Computação na UNIFESP (previsão Dez/2028) e possuo o Certificado em Ciência de Dados (Curso Sequencial) também pela UNIFESP. Meu foco principal é Engenharia de Software, Machine Learning e desenvolvimento com agentes de IA e Spec-Driven Development.',
      'Gosto de construir software partindo de bons fundamentos — combinando algoritmos, estruturas de dados, bancos de dados relacionais e modelagem estatística para entregar código modular, bem testado e bem documentado.',
    ],
  },
  interests: {
    summary: {
      en: "Outside of coding, I'm really into video games, movies, and geek culture in general—whether that's exploring worlds like Elden Ring or catching up on great cinema and sci-fi whenever I'm away from the terminal.",
      'pt-BR':
        'Fora do código, gosto bastante de videogames, filmes e cultura geek no geral — seja explorando mundos como Elden Ring ou aproveitando bons filmes e ficção científica quando estou longe do terminal.',
    },
    // Update this list anytime as your game rotation changes
    currentlyPlaying: ['The Binding of Isaac', 'Cyberpunk 2077'],
  },
  contactNote: {
    en: 'Always open to chatting about software engineering, data & ML projects, or tech in general—feel free to reach out through any channel below.',
    'pt-BR':
      'Sempre aberto para conversar sobre engenharia de software, projetos de dados e ML ou tecnologia no geral — fique à vontade para chamar por qualquer canal abaixo.',
  },
  contact: {
    email: 'brenoppprado@gmail.com',
    githubUrl: 'https://github.com/brenoprato',
    githubDisplay: 'github.com/brenoprato',
    linkedinUrl: 'https://www.linkedin.com/in/breno-porto/',
    linkedinDisplay: 'linkedin.com/in/breno-porto',
  },
};
