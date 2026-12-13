import type {
  ContactInfo,
  Education,
  EngineeringNote,
  Experience,
  ImpactMetric,
  LeetCodeStats,
  OpenSourceContribution,
  ProfileCard,
  Project,
  SocialLink,
  TechCategory,
} from '@/types';

export const resumeUrl: string =
  import.meta.env.VITE_RESUME_URL || '/resume.pdf';

export const contactInfo: ContactInfo = {
  email: 'itspratham2911@gmail.com',
  location: 'Umreth, Gujarat, India',
};

/** Intro under the home-page headline. Keep numbers out of it: the proof strip below carries them. */
export const heroIntro =
  'Software engineer with 2+ years building backend services and event-driven systems on AWS. Currently acting team lead at Elevation Services, building inventory and replenishment platforms for UK retailer Wickes.';

/** The one place on the home page where headline numbers appear. `to` is the page with the details. */
export const heroImpactMetrics: ImpactMetric[] = [
  { value: '30x', label: 'AWS Lambda speedup', sublabel: '30s → 1s API latency', to: '/projects' },
  { value: '100K+', label: 'Daily transactions', sublabel: '99.9% SLA at Wickes', to: '/experience' },
  { value: '2', label: 'Merged OSS PRs', sublabel: 'Spring Cloud AWS · CNCF Backstage', to: '/achievements' },
  { value: '2,030', label: 'LeetCode rating', sublabel: 'Knight · top 2.26%', to: '/achievements' },
];

/** Projects previewed on the home page, by title. */
export const homeProjectTitles = ['ScatterMerge', 'Voxi'];

export const engineeringNotes: EngineeringNote[] = [
  {
    id: 'lambda-30x',
    tag: 'Performance Engineering',
    title: 'Cutting AWS Lambda Latency from 30s to 1s',
    metric: '30x Speedup',
    summary:
      'Eliminated sequential database and event-bus round trips in a production receipt-processing API without sacrificing transactional integrity.',
    bullets: [
      'Replaced row-by-row MySQL writes with batched queries inside atomic transactions.',
      'Switched individual event emissions to batched EventBridge PutEvents calls.',
      'Preserved all-or-nothing consistency under peak retail traffic.',
    ],
  },
  {
    id: 'scattermerge-loom',
    tag: 'Concurrency & Resilience',
    title: 'ScatterMerge: Non-Blocking Aggregation with Virtual Threads',
    metric: 'Project Loom',
    summary:
      'Built an API aggregator and webhook dispatcher that handles slow upstream partner APIs without exhausting servlet threads.',
    bullets: [
      'Parallelized downstream HTTP calls via Scatter-Gather using Java Virtual Threads and CompletableFuture.',
      'Enforced strict timeout budgets with automatic fallback responses.',
      'Secured async webhook delivery with exponential backoff retries and HMAC-SHA256 signatures.',
    ],
    link: 'https://github.com/Theprathamshah/ScatterMerge',
    linkLabel: 'Inspect Source',
  },
  {
    id: 'oss-cncf-spring',
    tag: 'Open Source Internals',
    title: 'Virtual Threads in Spring Cloud AWS & Rendering Fix in CNCF Backstage',
    metric: '2 Merged PRs',
    summary:
      'Upstreamed production fixes into widely used Java cloud and CNCF developer-portal ecosystems.',
    bullets: [
      'Spring Cloud AWS (#1695): Wired Java 21+ Virtual Threads support into SQS listener container auto-configuration.',
      'CNCF Backstage (#35399): Eliminated infinite re-renders in Catalog EntitySwitch using async predicate caching + regression tests.',
    ],
    link: 'https://github.com/awspring/spring-cloud-aws/pull/1695',
    linkLabel: 'View PR #1695',
  },
];

export const featuredProjects: Project[] = [
  {
    title: 'ScatterMerge',
    description:
      'High-throughput asynchronous API aggregator & secure webhook dispatcher built with Java Virtual Threads.',
    longDescription:
      'Designed a high-throughput API aggregation service using the Scatter-Gather pattern to parallelize external API requests and reduce response latency. Leveraged Java Virtual Threads (Project Loom) and CompletableFuture under strict timeout budgets with automatic fallbacks, and implemented a secure webhook dispatcher with exponential backoff retries and HMAC-SHA256 signatures.',
    tech: ['Java', 'Spring Boot', 'Project Loom', 'Virtual Threads', 'CompletableFuture', 'WireMock', 'Docker'],
    impact: 'Non-blocking Scatter-Gather concurrency with exponential backoff & HMAC-SHA256 signed webhooks.',
    github: 'https://github.com/Theprathamshah/ScatterMerge',
    image: '/projects/scattermerge.webp',
    featured: true,
    caseStudy: {
      problem:
        'Aggregating multiple third-party partner APIs sequentially caused tail-latency spikes and platform thread starvation under concurrent traffic.',
      architecture: [
        'Scatter-Gather gateway executing fan-out requests concurrently via Java Virtual Threads and CompletableFuture.',
        'Per-dependency timeout budgets with graceful fallback payloads so one slow partner never blocks the whole response.',
        'Asynchronous webhook dispatcher signing payloads with HMAC-SHA256 and retrying transient failures with exponential backoff.',
      ],
      tradeoff:
        'Used Virtual Threads with bounded timeouts instead of reactive WebFlux pipelines to keep debugging, stack traces, and Spring Boot integration straightforward.',
      outcome:
        'Eliminated HTTP thread starvation under concurrency and verified failure/timeout paths end-to-end with WireMock and Docker.',
    },
  },
  {
    title: 'Voxi',
    description:
      'Audio Extraction & Noise Suppression SaaS powered by client-side WebAssembly (FFmpeg + RNNoise).',
    longDescription:
      'Designed a client-heavy, server-light SaaS architecture for local audio extraction and AI background noise suppression, eliminating server-side GPU processing costs. Compiled FFmpeg and RNNoise into WebAssembly, achieving 24x real-time processing speed and processing 60 seconds of audio in 2.5 seconds.',
    tech: ['Next.js', 'TypeScript', 'WebAssembly', 'FFmpeg', 'RNNoise', 'Supabase', 'Stripe', 'Tailwind CSS'],
    impact: '24x real-time WASM speed — 60s of audio processed in 2.5s with zero server GPU cost.',
    link: 'https://voxi-amber.vercel.app/',
    github: 'https://github.com/Theprathamshah/voxi',
    image: '/projects/voxi.webp',
    featured: true,
    caseStudy: {
      problem:
        'Server-side FFmpeg and neural noise suppression pipelines require expensive GPU/CPU workers and large media uploads before processing even starts.',
      architecture: [
        'Compiled FFmpeg and RNNoise directly into WebAssembly so audio extraction and denoising execute inside the user browser.',
        'Kept the server thin with Next.js, Supabase auth/storage metadata, and Stripe billing.',
      ],
      tradeoff:
        'Shifted compute to the browser memory budget instead of cloud workers—eliminating media transfer latency and GPU bills while requiring careful WASM heap cleanup.',
      outcome:
        'Achieved 24x real-time processing speed (60 seconds of audio denoised in 2.5 seconds) at zero server-side GPU cost.',
    },
  },
  {
    title: 'Replenishment & Stock Master Engine',
    description:
      'Distributed inventory source-of-truth & RMS processing 100,000+ daily order transactions for Wickes.',
    longDescription:
      'Engineered a Replenishment Management System (RMS) and centralized Stock Master architecture for a major UK retail client (Wickes), synchronizing inventory state across downstream services at 99.9% SLA and cutting Lambda receipt-processing latency 30x.',
    tech: ['Java', 'Spring Boot', 'AWS Lambda', 'EventBridge', 'SQS', 'MySQL', 'Microservices'],
    impact: '100K+ daily order transactions • 30x Lambda speedup (30s → 1s) • 99.9% SLA.',
    blueprint: {
      metric: '100K+ Txns / Day',
      subtitle: 'Wickes Production RMS & Stock Master',
      flow: ['Order Events', 'RMS Engine', 'Stock Master', 'EventBridge Sync'],
    },
    featured: true,
    caseStudy: {
      problem:
        'Fragmented inventory updates across retail services risked stock drift, while receipt processing took 30s per Lambda invocation due to unbatched DB and event calls.',
      architecture: [
        'Centralized Stock Master as the single source of truth for organization-wide inventory.',
        'Batched MySQL queries inside atomic transactions and switched to batched EventBridge integration.',
        'Hardened critical flows with P1/P2 observability and stakeholder runbooks.',
      ],
      tradeoff:
        'Accepted micro-batching boundaries inside the receipt pipeline to cut network round-trips 30x without losing atomic commit guarantees.',
      outcome:
        'Supported 100,000+ daily order transactions at 99.9% SLA, cut receipt API latency from 30s to 1s, and reduced incident MTTR by 30%.',
    },
  },
  {
    title: 'Event-Driven ETL & Dependency Graph',
    description:
      'Serverless ETL orchestration and graph-based dependency monitoring for 50k+ daily product updates.',
    longDescription:
      'Developed serverless, event-driven backend workflows on AWS (Lambda, Step Functions, EventBridge) alongside a graph-based dependency visualization tool for a major UK retailer (Wickes). Improved metadata monitoring, observability, and downstream synchronization across 50,000+ daily product updates.',
    tech: ['Java', 'Spring Boot', 'AWS Lambda', 'Step Functions', 'EventBridge', 'MySQL'],
    impact: 'Monitored and synchronized 50,000+ daily product updates with graph-based observability.',
    image: '/projects/etl.webp',
    featured: true,
    caseStudy: {
      problem:
        'With 50,000+ daily product metadata updates flowing through decoupled event-driven backends, tracing upstream/downstream failures across services was slow.',
      architecture: [
        'Orchestrated serverless ETL stages with AWS Lambda, Step Functions, and EventBridge.',
        'Built a graph-based dependency visualization tool wired directly to event-driven backend metadata.',
      ],
      tradeoff:
        'Maintained asynchronous decoupling via EventBridge while introducing a shared dependency metadata contract so operators could trace lineage.',
      outcome:
        'Improved metadata monitoring and operational visibility across 50,000+ daily product updates.',
    },
  },
  {
    title: 'Distributed Stock Migration',
    description:
      'Migrated 25 million stock records with zero downtime using AWS Step Functions and Stock Master sync.',
    longDescription:
      'Engineered a resilient migration strategy to move 25 million stock records from legacy systems to a centralized Stock Master microservices architecture, ensuring transactional integrity, zero downtime, and 99.9% reliability.',
    tech: ['Java', 'AWS Step Functions', 'S3', 'SQS', 'Microservices'],
    impact: 'Zero-downtime migration of 25M records with event-driven consistency.',
    image: '/projects/migration.webp',
    caseStudy: {
      problem:
        'Legacy stock data needed to move to modern microservices without halting live store operations or losing inventory accuracy.',
      architecture: [
        'Chunked S3-staged extraction orchestrated by AWS Step Functions with SQS buffering.',
        'Idempotent consumer writes with Dead Letter Queues and backoff retries for failed batches.',
      ],
      tradeoff:
        'Chose staged Step Functions orchestration with idempotent upserts over a risky big-bang cutover, enabling safe pause/resume.',
      outcome:
        'Migrated 25 million stock records with zero downtime and full data integrity.',
    },
  },
  {
    title: 'FreeChess Engine',
    description:
      'Full-featured chess platform with real-time AI analysis and TTS move explanations.',
    longDescription:
      'Engineered a comprehensive chess application featuring move validation, Stockfish game analysis, and a custom move-explanation engine powered by the Web Speech API. Integrated complex game logic with a responsive UI.',
    tech: ['React', 'TypeScript', 'Web Speech API', 'Stockfish', 'Framer Motion'],
    impact: 'Built a professional-grade chess suite with real-time engine analysis and voice commentary.',
    link: 'https://freechess-kappa.vercel.app/',
    github: 'https://github.com/Theprathamshah/Freechess',
    image: '/projects/freechess.webp',
    featured: true,
    caseStudy: {
      problem:
        'Standard chess analysis boards show raw centipawn numbers without translating tactical ideas into spoken, beginner-friendly explanations.',
      architecture: [
        'Integrated Stockfish engine evaluation in React + TypeScript with move-validation state.',
        'Added a custom move-explanation layer backed by the browser Web Speech API.',
      ],
      tradeoff:
        'Ran Stockfish and speech synthesis client-side for instant zero-latency feedback without backend session state.',
      outcome:
        'Delivered an interactive chess analysis platform with real-time evaluation and voice commentary.',
    },
  },
];

export const techStack: TechCategory[] = [
  {
    title: 'Systems & Core',
    description: 'Concurrency, clean architecture, and reliable distributed fundamentals.',
    icon: 'circuit-board',
    bottomLabel: 'Focus: Low-latency design, high-throughput impact.',
    items: [
      { name: 'Java' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'SQL' },
      { name: 'Python' },
      { name: 'C++' },
      { name: 'Linux' },
      { name: 'Docker' },
      { name: 'Microservices' },
      { name: 'Event-Driven Design' },
      { name: 'System Design' },
    ],
  },
  {
    title: 'Backend, Cloud & Data',
    description: 'Production APIs, event buses, and cloud-native infrastructure at scale.',
    icon: 'server',
    bottomLabel: 'Built For Scale: 100K+ daily transactions. 99.9% SLA.',
    items: [
      { name: 'Spring Boot' },
      { name: 'Spring Cloud AWS' },
      { name: 'Quarkus' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'REST APIs' },
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'DynamoDB' },
      { name: 'Redis' },
      { name: 'AWS Lambda' },
      { name: 'S3' },
      { name: 'SQS' },
      { name: 'SNS' },
      { name: 'EventBridge' },
      { name: 'Step Functions' },
      { name: 'API Gateway' },
      { name: 'IAM' },
      { name: 'Terraform' },
      { name: 'GitHub Actions' },
      { name: 'CI/CD' },
      { name: 'Backstage' },
    ],
  },
  {
    title: 'Frontend & Runtime',
    description: 'Modern interfaces and browser-native compute with WebAssembly.',
    icon: 'palette',
    bottomLabel: 'Clean • Fast • Client-Heavy: Zero-drama performance.',
    items: [
      { name: 'React' },
      { name: 'Next.js' },
      { name: 'WebAssembly' },
      { name: 'Tailwind CSS' },
      { name: 'Framer Motion' },
      { name: 'HTML5' },
      { name: 'CSS3' },
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: 'Elevation Services',
    role: 'Fullstack Software Developer',
    type: 'Full-time',
    duration: 'June 2024 — Present',
    location: 'Ahmedabad, India',
    current: true,
    achievements: [
      'Performance Engineering: Optimized a production AWS Lambda receipt-processing API, achieving a 30x performance improvement by reducing response time from 30 seconds to 1 second through MySQL query batching, atomic transactions, and batched EventBridge integration.',
      'Distributed Systems: Engineered a Replenishment Management System (RMS) processing 100,000+ daily order transactions for a major UK retail client (Wickes), ensuring data consistency across distributed services.',
      'System Architecture: Designed a centralized Stock Master system as the single source of truth for organization-wide inventory, enabling event-driven synchronization across downstream platforms.',
      'Technical Leadership: Led delivery for a 5-member global team as acting Team Lead, coordinating feature development, QA, and zero-downtime production releases.',
      'Production Reliability: Resolved critical P1/P2 incidents, reducing MTTR by 30% while supporting a 99.9% SLA through direct stakeholder collaboration.',
      'System Monitoring: Implemented a graph-based dependency visualization tool integrated with event-driven backends, improving metadata monitoring for 50,000+ daily product updates.',
    ],
    skills: [
      'Java',
      'Spring Boot',
      'AWS Lambda',
      'EventBridge',
      'SQS',
      'Step Functions',
      'MySQL',
      'Node.js',
      'Backstage',
    ],
  },
  {
    company: 'Gateway',
    role: 'Software Engineer Intern (Java)',
    type: 'Internship',
    duration: 'Nov 2023 — April 2024',
    achievements: [
      'Designed and developed an automated video generation pipeline using Java, Spring Boot, and FFmpeg to produce high-quality videos at 60 FPS.',
      'Implemented image processing workflows to optimize visual quality and performance during video rendering.',
      'Built a scheduler-driven automation system to publish generated videos to the designated portal every Monday at 12 AM without manual intervention.',
      'Ensured reliable and consistent content delivery through end-to-end automation of video generation and publishing.',
    ],
    skills: ['Java', 'Spring Boot', 'FFmpeg', 'Image Processing', 'Automation', 'Scheduling Systems'],
  },
  {
    company: 'TatvaSoft',
    role: 'Software Developer Intern',
    type: 'Internship',
    duration: 'May 2023 — June 2023',
    achievements: [
      'Developed a library management application using the MERN stack with a Material UI interface, global state management, and REST APIs to handle book inventory, user accounts, and transactions.',
      'Built and deployed a full-stack internal resource management tool, handling database design in MongoDB and backend logic with Express.js.',
    ],
    skills: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs'],
  },
];

export const education: Education = {
  institution: 'A.D. Patel Institute of Technology, Anand',
  degree: 'Bachelor of Engineering in Information Technology',
  duration: '2020 — 2024',
  grade: 'CGPA: 7.9',
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: 'Spring Cloud AWS',
    badge: 'Merged PR #1695',
    url: 'https://github.com/awspring/spring-cloud-aws/pull/1695',
    description:
      'Contributed Java 21+ Virtual Threads support for SQS listener container auto-configuration, integrating Spring Boot threading properties and compatibility handling.',
  },
  {
    project: 'Backstage (CNCF)',
    badge: 'Merged PR #35399',
    url: 'https://github.com/backstage/backstage/pull/35399',
    description:
      "Fixed infinite re-rendering in the Catalog plugin's EntitySwitch through asynchronous predicate caching and regression tests.",
  },
  {
    project: 'ChessKit',
    badge: 'Core Logic',
    url: 'https://chesskit.org/',
    description: 'Contributed to core Elo estimation logic for chess player analytics.',
  },
  {
    project: 'Learn Git Branching',
    badge: 'UX & Fixes',
    url: 'https://learngitbranching.js.org/',
    description: 'UX/UI enhancements and core bug fixes for the interactive Git playground.',
  },
];

export const leetcodeStats: LeetCodeStats = {
  tier: 'Knight',
  rating: 2030,
  topPercentage: 'Top 2.26%',
  solved: 960,
  easy: 299,
  medium: 555,
  hard: 106,
};

export const profiles: ProfileCard[] = [
  {
    platform: 'GitHub',
    username: 'Theprathamshah',
    link: 'https://github.com/Theprathamshah',
    description: 'Open-source & distributed systems engineering',
  },
  {
    platform: 'LeetCode',
    username: 'itspratham2911',
    link: 'https://leetcode.com/u/itspratham2911/',
    description: 'Knight (2,030 Rating • Top 2.26%) • 960+ problems solved across DSA and System Design.',
  },
  {
    platform: 'Chess.com',
    username: 'IndicHorseman',
    link: 'https://www.chess.com/member/IndicHorseman',
    description: 'Chess ♟️ — Analytical thinking outside code',
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/Theprathamshah',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pratham-shah-7924871b9/',
    icon: 'linkedin',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/itspratham2911/',
    icon: 'leetcode',
  },
];
