import type { TechnicalPillar } from './types';

export const TECHNICAL_PILLARS: readonly TechnicalPillar[] = [
  {
    id: 'ml-statistics',
    index: '01',
    title: {
      en: 'Machine Learning & Statistics',
      'pt-BR': 'Machine Learning & Estatística',
    },
    summary: {
      en: 'End-to-end Python pipelines, exploratory data analysis, preprocessing, statistical validation (normality tests, Spearman correlation, hypothesis testing, multiple regression), and scoring interfaces.',
      'pt-BR':
        'Pipelines em Python, análise exploratória de dados (EDA), pré-processamento, validação estatística (testes de normalidade, correlação de Spearman, testes de hipóteses, regressão múltipla) e interfaces de scoring.',
    },
    stackLine: 'Python · Pandas · Scikit-learn · XGBoost · Statistical Inference',
  },
  {
    id: 'software-systems',
    index: '02',
    title: {
      en: 'Software & Systems Engineering',
      'pt-BR': 'Desenvolvimento de Software & Sistemas',
    },
    summary: {
      en: 'Logic, data structures, OOP, REST API integration, Linux shell automation, and code quality with automated tests. Complementary knowledge in HTML, CSS, and JavaScript/Node.js.',
      'pt-BR':
        'Foco em lógica, estruturas de dados, POO, integração via APIs REST, automação com Shell Script em ambiente Linux e qualidade de código com testes automatizados. Base complementar em HTML, CSS e JS/Node.js.',
    },
    stackLine: 'Python · C · C++ · Rust · Go · Java · C# · Linux/Bash',
  },
  {
    id: 'data-versioning',
    index: '03',
    title: {
      en: 'Data & Versioning',
      'pt-BR': 'Dados & Versionamento',
    },
    summary: {
      en: 'Relational database modeling and SQL querying, Git/GitHub workflows, introductory containerization with Docker, and technical documentation.',
      'pt-BR':
        'Modelagem e consultas em bancos de dados relacionais, fluxos de versionamento com Git/GitHub, Docker (introdutório) e documentação técnica.',
    },
    stackLine: 'SQL · MySQL · Git · GitHub · Docker (intro)',
  },
  {
    id: 'ai-assisted-process',
    index: '04',
    title: {
      en: 'AI Agents & Spec-Driven Dev',
      'pt-BR': 'Agentes de IA & Spec-Driven Dev',
    },
    summary: {
      en: 'AI agent and subagent orchestration paired with Spec-Driven Development for system specification, implementation, diagnostics, and test automation.',
      'pt-BR':
        'Orquestração de agentes e subagentes de IA aliada a Spec-Driven Development para especificação, implementação, diagnóstico e automação de testes.',
    },
    stackLine: 'Claude Code · OpenCode · Multi-Agent Orchestration · Spec-Driven Dev',
  },
];
