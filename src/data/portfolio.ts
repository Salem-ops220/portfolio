export interface ExperienceSlide {
  id: string
  indexLabel: string
  role: string
  organization: string
  period: string
  location: string
  tag: string
  quote: string
  highlights: string[]
  stack: string[]
}

export interface ProjectCaseStudy {
  id: string
  year: string
  title: string
  subtitle: string
  category: string
  context: string
  summary: string
  metrics: { label: string; value: string }[]
  stack: string[]
  highlights: string[]
  accent: string
  previewType: 'deepskyn' | 'safrni' | 'smartforgreen' | 'rebooti'
  githubUrl: string
  liveUrl?: string
  demoVideoUrl?: string
  posterUrl?: string
  youtubeId?: string
}

export interface SkillItem {
  name: string
  category: 'frontend' | 'backend' | 'devops' | 'ai'
  level: string
  offsetClass: string
}

export interface ServiceItem {
  id: string
  title: string
  monoTag: string
  description: string
  tools: string[]
}

export interface ProcessStep {
  id: string
  label: string
  code: string
  description: string
  hudTitle: string
  hudStatus: string
  hudLines: string[]
  metrics: { key: string; val: string }[]
}

export const PROFILE = {
  name: 'Salem Ajimi',
  monogram: 'SA',
  wordmark: 'SalemAjimi',
  role: 'Full-Stack Web Developer & Cloud Engineer',
  headlineLine1: 'From Zero To Live.',
  headlineLine2: 'Websites Built To Ship.',
  shortBio:
    "I'm Salem Ajimi — I take ideas, brands, and businesses from a blank canvas to a fast, live website that lets the world see your work, book your services, and trust your brand. Full-stack code, AI features, and cloud shipping handled end-to-end.",
  location: 'Tunis, Tunisia',
  timezone: 'Africa/Tunis',
  gmtOffset: 'GMT +1',
  availability: 'Open for Client Projects & 2027 PFE',
  email: 'salem.ajimi@esprit.tn',
  phone: '+216 25 877 356',
  whatsapp: 'https://wa.me/21625877356?text=Hi%20Salem%2C%20I%27d%20love%20to%20discuss%20building%20a%20website!',
  github: 'https://github.com/Salem-ops220',
  linkedin: 'https://www.linkedin.com/in/salem-ajimi-0336b0313',
  languages: [
    { lang: 'Arabic', level: 'Native · C2' },
    { lang: 'English', level: 'Upper-Intermediate · B2' },
    { lang: 'French', level: 'Upper-Intermediate · B2' },
  ],
  competencies: [
    'Project Management',
    'Cross-Cultural Collaboration',
    'Team Leadership',
    'Public Relations',
  ],
}

export const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: 'smart-for-green',
    indexLabel: '01 / 04',
    role: 'DevOps Intern',
    organization: 'Startup Smart For Green',
    period: 'Sep 2026 – Present',
    location: 'Tunis, Tunisia',
    tag: 'DEVOPS · CI/CD · AWS SSM',
    quote:
      'Engineered multi-stage GitLab CI/CD pipelines, containerized NestJS & Prisma backends with Docker, centralized secrets in HashiCorp Vault (KV v2), and hardened AWS EC2 access via Systems Manager (SSM).',
    highlights: [
      'Multi-stage GitLab CI/CD (install, lint, test, build) enforcing automated quality gates',
      'Docker containerization + HashiCorp Vault (KV v2) centralized secrets management',
      'AWS EC2 (Ubuntu) configured securely via AWS Systems Manager (SSM)',
    ],
    stack: ['GitLab CI/CD', 'Docker', 'HashiCorp Vault', 'AWS EC2 & SSM', 'NestJS', 'Prisma'],
  },
  {
    id: 'safarni',
    indexLabel: '02 / 04',
    role: 'Full-Stack Web Developer Intern',
    organization: 'Safarni Agency',
    period: 'Jul 2026 – Aug 2026',
    location: 'Egypt (On-site)',
    tag: 'FULL-STACK · INTERNATIONAL ON-SITE',
    quote:
      'Developed SAFRNI on-site in Egypt — a complete travel booking platform powered by React 19, Tailwind CSS v4, NestJS, Prisma ORM, and PostgreSQL (Supabase) with JWT auth and Framer Motion.',
    highlights: [
      'Built end-to-end travel event browsing, booking, and itinerary workflows',
      'Architected scalable relational backend with NestJS, Prisma ORM & Supabase PostgreSQL',
      'Delivered JWT + bcrypt auth, TanStack Query state, Zod validation & Framer Motion UI',
    ],
    stack: ['React 19', 'Tailwind CSS v4', 'NestJS', 'Prisma', 'Supabase', 'TanStack Query'],
  },
  {
    id: 'aiesec',
    indexLabel: '03 / 04',
    role: 'Head of Exchange Operations',
    organization: 'AIESEC',
    period: '2022 – 2025',
    location: 'Tunisia · Global Network',
    tag: 'LEADERSHIP · 3 YEARS · GLOBAL OPS',
    quote:
      'Three years directing end-to-end international exchange operations — leading cross-functional teams across recruitment, preparation, and global participant experience.',
    highlights: [
      'Directed full lifecycle of international exchange programs for 3 consecutive years',
      'Led and mentored cross-cultural operations teams with high quality standards',
      'Built strong international communication, project management & public relations skills',
    ],
    stack: ['Team Leadership', 'Global Operations', 'Project Management', 'Cross-Cultural'],
  },
  {
    id: 'esprit',
    indexLabel: '04 / 04',
    role: 'CS Engineering Student (Bac+5)',
    organization: 'ESPRIT — Engineering School',
    period: 'Sep 2024 – Jun 2027 (Expected)',
    location: 'Tunis, Tunisia',
    tag: 'M.ENG. EQUIVALENT · SOFTWARE ENG.',
    quote:
      'Pursuing the National Engineering Degree in Computer Science with a focus on Software Engineering — combining rigorous system architecture, 135-suite automated testing, and cloud DevOps.',
    highlights: [
      'National Engineering Degree in Computer Science (Bac+5 / M.Eng. Equivalent)',
      'Core focus on Software Engineering, distributed backends, AI & DevOps automation',
      'Seeking an international 2027 PFE internship in Software Engineering or DevOps',
    ],
    stack: ['Software Engineering', 'TypeScript', 'Java', 'C', 'SQL', 'Cloud Architecture'],
  },
]

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'deepskyn',
    year: '2025 – 2026',
    title: 'DeepSkyn',
    subtitle: 'AI-Powered Skin Analysis Platform & Full DevOps Pipeline',
    category: 'AI · FULL-STACK · DEVOPS',
    context: '5-Member Engineering Team · ESPRIT',
    summary:
      'Production-grade AI skincare diagnostics platform pairing multi-angle computer vision (Gemini 2.5 Flash + MediaPipe Face Mesh) with 5-stage GitLab CI/CD, HashiCorp Vault dynamic secrets, Sonatype Nexus registry, and 135 automated test suites.',
    metrics: [
      { label: 'Test Suites', value: '135' },
      { label: 'Prisma Models', value: '20+' },
      { label: 'CI/CD Stages', value: '5-Stage' },
    ],
    stack: [
      'NestJS',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Gemini 2.5',
      'Groq',
      'MediaPipe',
      'GitLab CI/CD',
      'Docker DinD',
      'HashiCorp Vault',
      'Sonatype Nexus',
      'Prometheus',
      'Stripe',
    ],
    highlights: [
      'Engineered 5-stage GitLab CI/CD pipelines (install, lint, test, build, docker) with multi-stage Alpine Dockerfiles (Nginx SPA & pruned Node/Prisma image).',
      'Wired GitLab OIDC/JWT → HashiCorp Vault (KV v2) dynamic secrets injection and Docker-in-Docker publishing to a self-hosted Sonatype Nexus 3 registry.',
      'Built multi-angle skin analysis (Google Gemini 2.5 Flash, Cloudinary) with face-validity gatekeeping, MediaPipe Face Mesh landmarks & interactive HTML5 Canvas lesion heatmap.',
      'Migrated conversational AI assistant to Groq with COACH / GENERAL routing, tiered usage quotas, Stripe billing, and real-time Socket.IO alerts.',
      'Implemented JWT, Google OAuth 2.0, Email 2FA/OTP + RBAC on a 20+ model PostgreSQL schema, Prometheus /metrics verification, Habit Tracker, Web Speech API screen reader, and 135 Jest/Vitest/RTL test suites.',
    ],
    accent: '#5E6E54',
    previewType: 'deepskyn',
    githubUrl: 'https://github.com/Salem-ops220',
    demoVideoUrl: '/videos/deepskyn-demo.mp4',
    posterUrl: '/videos/deepskyn-poster.jpg',
    youtubeId: 'd8FFNEgjesc',
  },
  {
    id: 'safrni',
    year: '2026',
    title: 'SAFRNI',
    subtitle: 'Full-Stack Travel Booking & Itinerary Platform',
    category: 'FULL-STACK · TRAVEL TECH',
    context: 'Safarni Agency · Egypt (On-site Internship)',
    summary:
      'Modern full-stack travel booking web application engineered on-site in Egypt. Enables travelers to discover events, reserve trips, and manage dynamic itineraries on a clean, fluid React 19 interface backed by NestJS and Supabase PostgreSQL.',
    metrics: [
      { label: 'Frontend', value: 'React 19' },
      { label: 'Backend', value: 'NestJS' },
      { label: 'Delivery', value: 'On-Site EG' },
    ],
    stack: [
      'React 19',
      'Tailwind CSS v4',
      'TypeScript',
      'NestJS',
      'Prisma ORM',
      'PostgreSQL',
      'Supabase',
      'Vite',
      'TanStack Query',
      'React Hook Form',
      'Zod',
      'Framer Motion',
    ],
    highlights: [
      'Built complete booking discovery, reservation, and itinerary management flows with React 19, Vite, and Tailwind CSS v4.',
      'Architected a scalable relational schema in PostgreSQL (Supabase) via Prisma ORM for accounts, role-based permissions, and booking lifecycles.',
      'Secured user sessions with JWT authentication and bcrypt hashing, paired with strict Zod schema validation and TanStack Query caching.',
      'Collaborated daily on-site with an international engineering team in Egypt.',
    ],
    accent: '#3B5978',
    previewType: 'safrni',
    githubUrl: 'https://github.com/Salem-ops220',
    liveUrl: 'https://safrni.org/',
    posterUrl: '/images/safrni-preview.png',
  },
  {
    id: 'smart-for-green-cloud',
    year: '2026 – Present',
    title: 'Smart For Green Infra',
    subtitle: 'Automated CI/CD, Vault Secrets & AWS SSM Deployment',
    category: 'DEVOPS · CLOUD SECURITY',
    context: 'Startup Smart For Green · Tunis',
    summary:
      'Zero-trust cloud delivery architecture for a production NestJS & Prisma backend: automated GitLab CI/CD quality gates, Dockerized runtime environments, HashiCorp Vault (KV v2) secret orchestration, and keyless AWS EC2 access via SSM.',
    metrics: [
      { label: 'Secrets', value: 'Vault KV2' },
      { label: 'Access', value: 'AWS SSM' },
      { label: 'Runtime', value: 'Docker' },
    ],
    stack: [
      'GitLab CI/CD',
      'Docker',
      'HashiCorp Vault (KV v2)',
      'AWS EC2',
      'AWS SSM',
      'Ubuntu Linux',
      'NestJS',
      'Prisma',
    ],
    highlights: [
      'Engineered and maintained multi-stage GitLab CI/CD pipelines (install, lint, test, build) for reliable backend delivery.',
      'Containerized backend services with Docker and eliminated static .env sprawl using HashiCorp Vault (KV v2).',
      'Provisioned and hardened an Ubuntu AWS EC2 instance managed securely via AWS Systems Manager (SSM) without exposed SSH ports.',
    ],
    accent: '#4E6B50',
    previewType: 'smartforgreen',
    githubUrl: 'https://github.com/Salem-ops220',
  },
  {
    id: 'rebooti-tounsi',
    year: '2025',
    title: 'Rebooti Tounsi',
    subtitle: 'Role-Based Desktop Management System',
    category: 'DESKTOP · JAVA · MYSQL',
    context: 'Software Engineering Project · ESPRIT',
    summary:
      'Structured Java & MySQL desktop management system built with secure credential flows, distinct role-based admin and user dashboards, and an accessible, clean desktop GUI.',
    metrics: [
      { label: 'Language', value: 'Java' },
      { label: 'Database', value: 'MySQL' },
      { label: 'Access', value: 'RBAC' },
    ],
    stack: ['Java', 'MySQL', 'SQL', 'RBAC', 'Desktop GUI', 'Authentication'],
    highlights: [
      'Designed normalized MySQL relational tables supporting multi-role user accounts and operational records.',
      'Implemented secure login authentication and role-based access routing between admin and standard user dashboards.',
      'Crafted an accessible desktop GUI focused on clarity and day-to-day operational speed.',
    ],
    accent: '#6E5A4F',
    previewType: 'rebooti',
    githubUrl: 'https://github.com/Salem-ops220',
  },
]

export const TECH_CLOUD: SkillItem[] = [
  { name: 'React 19', category: 'frontend', level: 'CORE', offsetClass: 'md:mt-0' },
  { name: 'TypeScript', category: 'frontend', level: 'CORE', offsetClass: 'md:mt-8' },
  { name: 'NestJS', category: 'backend', level: 'CORE', offsetClass: 'md:mt-2' },
  { name: 'Docker & DinD', category: 'devops', level: 'CORE', offsetClass: 'md:mt-10' },
  { name: 'GitLab CI/CD', category: 'devops', level: 'CORE', offsetClass: 'md:mt-4' },
  { name: 'PostgreSQL', category: 'backend', level: 'CORE', offsetClass: 'md:mt-12' },
  { name: 'HashiCorp Vault', category: 'devops', level: 'SECURITY', offsetClass: 'md:mt-2' },
  { name: 'AWS EC2 & SSM', category: 'devops', level: 'CLOUD', offsetClass: 'md:mt-9' },
  { name: 'Tailwind CSS v4', category: 'frontend', level: 'UI', offsetClass: 'md:mt-0' },
  { name: 'Prisma ORM', category: 'backend', level: 'DATA', offsetClass: 'md:mt-6' },
  { name: 'Gemini 2.5 & Groq', category: 'ai', level: 'AI / LLM', offsetClass: 'md:mt-10' },
  { name: 'Sonatype Nexus', category: 'devops', level: 'REGISTRY', offsetClass: 'md:mt-3' },
  { name: 'Nginx', category: 'devops', level: 'EDGE', offsetClass: 'md:mt-8' },
  { name: 'Prometheus & Grafana', category: 'devops', level: 'OBS', offsetClass: 'md:mt-1' },
  { name: 'MediaPipe Vision', category: 'ai', level: 'CV', offsetClass: 'md:mt-7' },
  { name: 'Supabase', category: 'backend', level: 'DB', offsetClass: 'md:mt-4' },
  { name: 'TanStack Query', category: 'frontend', level: 'STATE', offsetClass: 'md:mt-9' },
  { name: 'Jest & Vitest', category: 'ai', level: '135 SUITES', offsetClass: 'md:mt-2' },
  { name: 'Socket.IO', category: 'backend', level: 'REALTIME', offsetClass: 'md:mt-6' },
  { name: 'Angular · Java · C', category: 'frontend', level: 'POLYGLOT', offsetClass: 'md:mt-11' },
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    title: '0 → Live Websites',
    monoTag: 'BRAND SITES, PORTFOLIOS, LANDING PAGES, SEO & SPEED',
    description:
      'Custom websites built from scratch so customers immediately see your work, understand your offer, and reach out — fast on every phone and desktop.',
    tools: ['React 19', 'Tailwind v4', 'Framer Motion', 'SEO & Performance'],
  },
  {
    id: 'fullstack',
    title: 'Booking & Web Apps',
    monoTag: 'BOOKING FLOWS, STRIPE PAYMENTS, DASHBOARDS, AUTH',
    description:
      'Complete web applications like SAFRNI and DeepSkyn — user accounts, role-based admin dashboards, reservations, and Stripe billing engineered end-to-end.',
    tools: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe'],
  },
  {
    id: 'ai',
    title: 'AI & Interactive 3D',
    monoTag: 'AI ASSISTANTS, THREE.JS 3D, MEDIAPIPE, REAL-TIME',
    description:
      'Make your brand unforgettable with custom 3D WebGL storytelling, Gemini & Groq AI assistants that answer customers 24/7, and live Socket.IO updates.',
    tools: ['Three.js', 'GSAP', 'Gemini 2.5', 'Groq AI', 'Socket.IO'],
  },
  {
    id: 'shipping',
    title: 'Launch & Cloud Hosting',
    monoTag: 'DOMAIN, HTTPS SSL, DOCKER, AWS, CI/CD AUTOMATION',
    description:
      "I don't just hand you code — I ship your website live on your domain with SSL security, Docker containers, AWS hosting, Vault secrets, and live monitoring.",
    tools: ['AWS EC2/SSM', 'Docker', 'Nginx', 'GitLab CI/CD', 'Vault KV v2'],
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'architect',
    label: 'Discovery',
    code: 'STEP 01 · ZERO TO BLUEPRINT',
    description:
      'We clarify your goals, your audience, and the exact work or services you want people to see. You get a clear structure, timeline, and interactive layout plan before coding starts.',
    hudTitle: 'PROJECT SCOPE & WIREFRAME LOCK',
    hudStatus: 'READY · BRAND & ARCHITECTURE DEFINED',
    hudLines: [
      '$ init-project --from-zero --target=production',
      '✓ Mapped customer journey: Landing → Showcase → Conversion',
      '✓ Designed PostgreSQL / Prisma schema & secure auth model',
      '✓ Locked responsive layout for mobile, tablet & desktop',
    ],
    metrics: [
      { key: 'DELIVERABLE', val: 'Clear Plan & UI' },
      { key: 'STRUCTURE', val: 'SEO & Mobile-First' },
      { key: 'TIMELINE', val: 'Milestone-Driven' },
    ],
  },
  {
    id: 'develop',
    label: 'Build',
    code: 'STEP 02 · FULL-STACK & MOTION',
    description:
      'I build your frontend and backend myself — fast React 19 interfaces, smooth animations, 3D visuals, booking or contact flows, and AI assistants tailored to your brand.',
    hudTitle: 'FULL-STACK PRODUCT CONSTRUCTION',
    hudStatus: 'BUILDING · REACT 19 + NESTJS',
    hudLines: [
      '$ vite build && nest build',
      '✓ Crafted responsive UI: React 19 + Tailwind v4 + Motion',
      '✓ Wired live features: Booking, Stripe, AI Coach & CMS',
      '✓ Optimized media, videos & 3D assets for instant load',
    ],
    metrics: [
      { key: 'FRONTEND', val: 'React 19 · Vite' },
      { key: 'BACKEND', val: 'NestJS · Postgres' },
      { key: 'AI / 3D', val: 'Gemini · Three.js' },
    ],
  },
  {
    id: 'automate',
    label: 'Test & Secure',
    code: 'STEP 03 · QUALITY & ZERO-TRUST',
    description:
      'Before launch, every form, payment, and API route is verified with automated tests and secured with HTTPS, role-based access, and zero-leak secret management.',
    hudTitle: 'AUTOMATED QUALITY & SECURITY GATE',
    hudStatus: 'PASSED · 135 TEST SUITES GREEN',
    hudLines: [
      '[stage 1/5] install  → clean reproducible build',
      '[stage 2/5] lint     → strict TypeScript (0 errors)',
      '[stage 3/5] test     → Jest / Vitest / E2E suites PASSED',
      '[stage 4/5] secrets  → HashiCorp Vault KV v2 secured',
      '[stage 5/5] package  → slim Alpine Docker image ready',
    ],
    metrics: [
      { key: 'QUALITY', val: 'Automated Tests' },
      { key: 'SECURITY', val: 'HTTPS · Auth · Vault' },
      { key: 'CONTAINERS', val: 'Alpine Docker' },
    ],
  },
  {
    id: 'observe',
    label: 'Ship Live',
    code: 'STEP 04 · DOMAIN, HOSTING & HANDOFF',
    description:
      'Your website goes live on your custom domain so customers worldwide can see your work immediately — backed by cloud hosting, uptime monitoring, and full post-launch support.',
    hudTitle: 'LIVE PRODUCTION LAUNCH',
    hudStatus: 'ONLINE · YOURBRAND.COM IS LIVE',
    hudLines: [
      '$ deploy --env=production --domain=yourbrand.com',
      '✓ Custom domain + SSL certificate active (HTTPS)',
      '✓ Nginx edge + AWS EC2 responding fast worldwide (38ms)',
      '✓ Prometheus & Grafana health monitoring live 24/7',
    ],
    metrics: [
      { key: 'LIVE URL', val: 'Custom Domain + SSL' },
      { key: 'SPEED', val: 'Fast Worldwide' },
      { key: 'SUPPORT', val: 'Full Handoff' },
    ],
  },
]
