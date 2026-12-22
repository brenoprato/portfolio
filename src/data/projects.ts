import type { Project } from './types';

export const PROJECTS: readonly Project[] = [
  {
    id: 'mp3-tui',
    name: 'mp3-tui',
    category: {
      en: 'Systems & Terminal UI',
      'pt-BR': 'Sistemas & Terminal UI',
    },
    year: '2026',
    status: 'active',
    summary: {
      en: 'Terminal music player written in Rust with a Yazi-inspired interface, source-based local library, and real-time FFT spectrum visualizer.',
      'pt-BR':
        'Player de música de terminal escrito em Rust com interface inspirada no Yazi, biblioteca local orientada a fontes e visualizador de espectro FFT em tempo real.',
    },
    highlights: {
      en: [
        'Source-based local music library with multi-token live filtering, background directory scanning (walkdir + lofty duration probing), shuffle, repeat modes, and ±5s seeking.',
        'Real-time FFT spectrum visualizer powered by a lock-free atomic PCM ring buffer (SampleRingBuffer) and rustfft with Hann windowing, logarithmic frequency bands, and Unicode meters.',
        'Atomic TOML XDG configuration, JSON duration cache invalidated by (file_size, mtime), adaptive terminal ANSI theming, and cross-platform support (Linux, macOS, Windows).',
      ],
      'pt-BR': [
        'Biblioteca local baseada em diretórios-fonte com busca instantânea multi-token, varredura em background (walkdir + leitura rápida de duração via lofty), shuffle, repeat e seek de ±5s.',
        'Visualizador de espectro FFT em tempo real via ring buffer PCM atômico lock-free (SampleRingBuffer) + rustfft com janela de Hann, bandas logarítmicas e medidores Unicode.',
        'Persistência XDG segura com escrita atômica em TOML, cache JSON invalidado por (file_size, mtime), tema ANSI adaptativo e suporte multiplataforma (Linux, macOS e Windows).',
      ],
    },
    stack: ['Rust', 'Ratatui', 'Rodio', 'rustfft', 'Lofty', 'Walkdir', 'Crossterm'],
    repoUrl: 'https://github.com/brenoprato/mp3-tui',
  },
  {
    id: 'ml-lol',
    name: 'ml-lol',
    category: {
      en: 'Data Engineering & Backend CLI',
      'pt-BR': 'Engenharia de Dados & Backend CLI',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'Rate-limit compliant Riot Games API extraction pipeline and interactive CLI normalizing ranked match payloads into a 108-feature dataset for ML.',
      'pt-BR':
        'Pipeline resiliente de extração na Riot Games API e CLI interativa que normaliza partidas ranqueadas em um dataset tabular de 108 features para ML.',
    },
    highlights: {
      en: [
        'Dual-window Token Bucket rate limiter enforcing Riot short (20 req/1s) and long (100 req/120s) limits with safety margins and reactive HTTP 429 Retry-After backoff.',
        'Multi-region crawler across all ranked tiers (Iron to Challenger) supporting BFS Snowball Graph discovery or strict seed-tier collection, with atomic JSON checkpointing for pause/resume.',
        'Built with Spec-Driven Development (.context/ specs and plans), Pydantic DTO validation, synchronous Snappy Parquet + CSV export, offline dataset filtering, and 9 pytest test modules.',
      ],
      'pt-BR': [
        'Rate limiter Token Bucket de janela dupla respeitando os limites curto (20 req/1s) e longo (100 req/120s) da Riot com margem de segurança e backoff reativo para HTTP 429 (Retry-After).',
        'Crawler multirregião em todos os elos ranqueados (Ferro a Desafiante) com descoberta em grafo BFS (Snowball) ou coleta estrita por tier, além de checkpointing atômico em JSON para pausa/retomada.',
        'Estruturado com Spec-Driven Development (.context/), validação Pydantic, exportação síncrona em Apache Parquet (Snappy) + CSV, filtragem offline e suíte com 9 módulos de testes em pytest.',
      ],
    },
    stack: ['Python', 'Pydantic', 'Apache Parquet', 'Rich', 'Questionary', 'Pytest'],
    repoUrl: 'https://github.com/brenoprato/ml-lol',
  },
  {
    id: 'supervised-learning-burnout-study',
    name: 'supervised-learning-burnout-study',
    category: {
      en: 'Machine Learning',
      'pt-BR': 'Machine Learning',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'Modular Python ML pipeline for employee burnout risk prediction with EDA, cross-validation, subgroup equity analysis, and a continuous scoring interface.',
      'pt-BR':
        'Pipeline modular de Machine Learning em Python para predição de risco de burnout com EDA, validação cruzada, análise de equidade e função de scoring contínuo.',
    },
    highlights: {
      en: [
        'Modular 5-stage pipeline (eda, preprocessing, training, evaluation, scoring) over the Remote Work Health Impact Survey 2025 dataset (3,157 records across remote, hybrid, and on-site work).',
        'Benchmark across Linear Regression (baseline: MAE 0.635, RMSE 0.764), Random Forest (MAE 0.665), and XGBoost (MAE 0.640; 5-fold CV MAE 0.596 ± 0.009).',
        'Feature importance analysis (Work_Arrangement, Age, Hours_Per_Week), subgroup equity checks, predict_burnout() 0–1 scoring interface, and a suite of 111 automated tests preventing pipeline regressions.',
      ],
      'pt-BR': [
        'Pipeline modular em 5 etapas (eda, preprocessing, training, evaluation, scoring) sobre o Remote Work Health Impact Survey 2025 (3.157 registros em regimes remoto, híbrido e presencial).',
        'Benchmark comparativo entre Regressão Linear (baseline: MAE 0,635, RMSE 0,764), Random Forest (MAE 0,665) e XGBoost (MAE 0,640; validação cruzada k=5 com MAE 0,596 ± 0,009).',
        'Análise de importância de features (Work_Arrangement, Age, Hours_Per_Week), verificação de equidade por subgrupo, função predict_burnout() (0–1) e suíte com 111 testes automatizados prevenindo regressões.',
      ],
    },
    stack: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Linear Regression'],
    repoUrl: 'https://github.com/brenoprato/supervised-learning-burnout-study',
  },
  {
    id: 'pib-pc-regressao-multipla',
    name: 'pib-pc-regressao-multipla',
    category: {
      en: 'Statistical Modeling & Automation',
      'pt-BR': 'Modelagem Estatística & Automação',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'Log–Log Multiple Linear Regression modeling state-level GDP per capita across all 27 Brazilian states from official IBGE SIDRA tables, paired with an automated R + Python build pipeline.',
      'pt-BR':
        'Regressão Linear Múltipla (modelo Log–Log) explicando o PIB per capita das 27 UFs brasileiras com dados oficiais do IBGE SIDRA e pipeline automatizado em R + Python.',
    },
    highlights: {
      en: [
        'Cross-sectional Log–Log OLS model over IBGE SIDRA tables 5938 and 6579 achieving R² = 0.9901 (adjusted R² = 0.9883, F = 548.0, p < 2.2e-16) across all four economic sectors.',
        'Multivariate Box-Tidwell linearity testing, VIF multicollinearity diagnostics, residual normality/homoscedasticity checks, and 95% confidence and prediction intervals.',
        'Reproducible Python + R pipeline automating IBGE data extraction, self-contained Colab notebook execution, and 21-page widescreen PDF report compilation via WeasyPrint.',
      ],
      'pt-BR': [
        'Modelo OLS Log–Log em corte transversal integrando as tabelas 5938 e 6579 do IBGE SIDRA com R² = 0,9901 (R² ajustado = 0,9883, F = 548,0, p < 2,2e-16) nos quatro setores econômicos.',
        'Teste multivariado de linearidade Box-Tidwell, diagnóstico de multicolinearidade (VIF), validação de resíduos e estimação com intervalos de confiança e predição de 95%.',
        'Pipeline reprodutível em Python + R automatizando extração do IBGE, execução de notebook Colab autocontido e compilação de relatório PDF widescreen de 21 páginas via WeasyPrint.',
      ],
    },
    stack: ['R', 'Python', 'Multiple Regression (OLS)', 'IBGE SIDRA', 'WeasyPrint'],
    repoUrl: 'https://github.com/brenoprato/pib-pc-regressao-multipla',
  },
  {
    id: 'projetos-POO',
    name: 'projetos-POO',
    category: {
      en: 'Systems Interop & OOP',
      'pt-BR': 'Interop de Sistemas & POO',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'C# (.NET 10) applications featuring a cross-platform idle monitor with native Linux Wayland C FFI and Win32 P/Invoke, alongside graphical games built with Raylib-cs.',
      'pt-BR':
        'Aplicações em C# (.NET 10) incluindo um monitor de inatividade multiplataforma com FFI nativo em C para Linux Wayland e P/Invoke Win32, além de jogos gráficos em Raylib-cs.',
    },
    highlights: {
      en: [
        'AFK Notifier implements a polymorphic IIdleDetector using Win32 user32.dll (GetLastInputInfo) on Windows and a native C wrapper over libwayland-client + ext-idle-notify-v1 on Linux.',
        'Automated conditional native C shared-library compilation inside MSBuild (.csproj), paired with active process tracking, video window alerts, and consolidated HTML log reports.',
        'Includes Blackjack (operator overloading, inheritance, encapsulation) and Pong (dedicated logic thread and custom UI components) rendered with Raylib-cs.',
      ],
      'pt-BR': [
        'AFK Notifier implementa detecção polimórfica (IIdleDetector) via P/Invoke em user32.dll (GetLastInputInfo) no Windows e wrapper nativo em C com libwayland-client + ext-idle-notify-v1 no Linux.',
        'Compilação condicional automática da biblioteca compartilhada em C integrada ao MSBuild (.csproj), rastreamento de processos ativos, alertas em vídeo e relatórios consolidados.',
        'Inclui implementações gráficas de Blackjack (sobrecarga de operadores, herança e composição) e Pong (loop lógico em thread dedicada) utilizando Raylib-cs.',
      ],
    },
    stack: ['C# (.NET 10)', 'C', 'libwayland-client', 'Win32 P/Invoke', 'Raylib-cs'],
    repoUrl: 'https://github.com/brenoprato/projetos-POO',
  },
  {
    id: 'urban-maintenance-db',
    name: 'urban-maintenance-db',
    category: {
      en: 'Relational Database Design',
      'pt-BR': 'Modelagem de Banco de Dados',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'Normalized 14-table relational database schema for municipal infrastructure maintenance, accompanied by automated Java and Makefile diagramming and SQLite validation tooling.',
      'pt-BR':
        'Modelagem relacional normalizada de 14 tabelas para gestão de manutenção de infraestrutura urbana, com automação em Java e Makefile para geração de diagramas e validação em SQLite.',
    },
    highlights: {
      en: [
        'Models the full municipal maintenance lifecycle: CEP-geolocated citizen incident reports with media attachments, department routing, crew and fleet dispatch, work orders, and citizen ratings.',
        'Tracks material stock levels and supplier procurement batches with composite primary keys, foreign key cascades, and strict domain constraints in schema.sql.',
        'Includes custom Java + Makefile automation to programmatically generate conceptual/logical diagrams (SVG/PNG/PDF) and validate DDL execution against SQLite.',
      ],
      'pt-BR': [
        'Modela o ciclo completo de zeladoria urbana: ocorrências geolocalizadas por CEP com anexos de mídia, triagem por secretaria, alocação de equipes e frota, ordens de serviço e avaliação do cidadão.',
        'Controla estoque de insumos e lotes de fornecimento por CNPJ utilizando chaves primárias compostas, integridade referencial e restrições de domínio em schema.sql.',
        'Inclui automação em Java + Makefile para geração programática dos diagramas conceituais/lógicos (SVG/PNG/PDF) e validação automatizada do DDL em SQLite.',
      ],
    },
    stack: ['SQL', 'SQLite', 'Relational Modeling', 'Java', 'Makefile'],
    repoUrl: 'https://github.com/brenoprato/urban-maintenance-db',
  },
  {
    id: 'working-hours-on-wellbeing',
    name: 'working-hours-on-wellbeing',
    category: {
      en: 'Statistical Inference',
      'pt-BR': 'Inferência Estatística',
    },
    year: '2026',
    status: 'completed',
    summary: {
      en: 'Cross-country statistical analysis across 130 nations quantifying the relationship between weekly working hours and national well-being while controlling for GDP and social support.',
      'pt-BR':
        'Estudo estatístico entre 130 países quantificando a relação entre jornada semanal de trabalho e bem-estar populacional com controle por PIB per capita e suporte social.',
    },
    highlights: {
      en: [
        'Merges Our World in Data working-hours series with the World Happiness Report across 130 countries segmented into Reduced (<35h), Standard (35–40h), and Extended (>40h) regimes.',
        'Applies Shapiro-Wilk normality tests to select non-parametric inference: Spearman correlation (ρ = −0.421, p < 0.001) and Kruskal-Wallis (H = 18.54, p = 0.0001) with Bonferroni Dunn post-hoc.',
        'Multiple linear regression (R² = 0.729) demonstrates weekly working hours remain a statistically significant negative predictor (β = −0.0294, p = 0.007) even controlling for log GDP per capita and social support.',
      ],
      'pt-BR': [
        'Integra séries de jornada da Our World in Data com o World Happiness Report em 130 países segmentados nos regimes Reduced (<35h), Standard (35–40h) e Extended (>40h).',
        'Aplica testes de normalidade Shapiro-Wilk para seleção não paramétrica: correlação de Spearman (ρ = −0,421, p < 0,001) e Kruskal-Wallis (H = 18,54, p = 0,0001) com post-hoc de Dunn (Bonferroni).',
        'Regressão linear múltipla (R² = 0,729) comprova efeito negativo significativo da jornada semanal (β = −0,0294, p = 0,007) mesmo controlando por log do PIB per capita e suporte social.',
      ],
    },
    stack: ['Python', 'Pandas', 'SciPy', 'Statsmodels', 'Matplotlib', 'LaTeX'],
    repoUrl: 'https://github.com/brenoprato/working-hours-on-wellbeing',
  },
];
