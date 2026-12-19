// Resume content. Kept truthful and interview-defensible.

export const profile = {
  name: 'Anand',
  title: 'Software Development Engineer',
  tagline: 'Full-Stack (MERN) · AWS / DevOps · Application Security',
  location: 'Gurugram, India',
  blurb:
    'I build secure, production-grade web applications end to end — from React front ends to Node APIs, and the AWS, CI/CD and security that ship them.',
  links: {
    github: 'https://github.com/Anand-8876',
    linkedin: 'https://www.linkedin.com/in/anand-29b9b3257',
    portfolio: 'https://anand-portfolio-cyan.vercel.app',
    email: 'anand02102@gmail.com',
  },
};

export const stats = [
  { value: '1.5+', label: 'Years as SDE' },
  { value: '17', label: 'Modules shipped' },
  { value: '1.6→1.7.6', label: 'Releases owned' },
  { value: '~50', label: 'OTP-gated exports' },
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: 'Software Development Engineer',
    company: 'SS Innovations International',
    period: 'Sep 2025 — Present',
    points: [
      'Sole owner of development, AWS/DevOps and security for a 17-module, HIPAA-oriented healthcare operations platform (React, Redux Toolkit, MUI over Node/Express/MongoDB). Shipped releases 1.6 → 1.7.6.',
      'Built a staged GitLab CI/CD pipeline: blue/green EC2 deploys, self-hosted runners, branch/tag guards, manual production approval and no SSH — cutting staging deploys to ~20 minutes.',
      'Migrated from PM2 to Docker + ECR (immutable tags, scan-on-push) with Trivy, Gitleaks and npm-audit gates blocking releases on HIGH/CRITICAL findings, plus a CycloneDX SBOM.',
      'Applied least-privilege IAM per environment; moved secrets to SSM Parameter Store + Secrets Manager encrypted with KMS; stood up a production Cognito pool with a unit-tested Lambda user-migration trigger.',
      'Hardened the app: Redis session revocation (fixed a race), CSRF, CSP/HSTS, CORS allowlist, rate limiting, multi-tenant zone access control, patient-data log masking and OTP-gated exports (~50 endpoints).',
      'Authored IEC 62304 / FDA cybersecurity docs (STRIDE threat model, pen-test protocol, SBOM, vulnerability-management plan) and remediated the findings.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'SS Innovations International',
    period: 'Mar 2025 — Aug 2025',
    points: [
      'Built hospital-management features in React/Vite over a Node.js backend.',
      'Implemented real-time video between users over WebRTC, with Socket.io for signalling.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Doubt Free',
    period: 'Oct 2023 — Mar 2024',
    points: [
      'Built interactive React/Next.js front-end routes, forms and layouts for an education portal.',
      'Reworked styling to responsive Tailwind CSS for mobile and desktop.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'H Care',
    period: 'Sep 2022 — Nov 2022',
    points: [
      'Built UI modules and helped troubleshoot REST endpoints on a healthcare platform.',
      'Learned production Git flow, agile practices and test assertions.',
    ],
  },
];

export type Project = {
  name: string;
  blurb: string;
  tech: string[];
  repo: string;
  live?: string;
};

export const projects: Project[] = [
  {
    name: 'webscan',
    blurb:
      'A single-file, WSTG-aligned web-app security scanner. Scope-locked, read-only, non-destructive; reports headers, exposed files, endpoint discovery and auth/injection signals.',
    tech: ['Python', 'requests', 'OWASP WSTG'],
    repo: 'https://github.com/Anand-8876/webscan',
  },
  {
    name: 'Anand-OS',
    blurb:
      'A desktop operating system in the browser: window manager, Unix-style shell, IndexedDB file system, permission-sandboxed apps and a Claude-powered assistant that drives the OS via tool calls.',
    tech: ['React', 'TypeScript', 'Zustand', 'Vite'],
    repo: 'https://github.com/Anand-8876/Anand-OS',
    live: 'https://anand-os.vercel.app',
  },
  {
    name: 'CodeArena',
    blurb:
      'An online judge with 100 DSA problems and sandboxed Python/JS execution — a concurrency-limited worker pool with time and heap limits, a Monaco editor and a leaderboard.',
    tech: ['Next.js', 'Node.js'],
    repo: 'https://github.com/Anand-8876/coding-round',
    live: 'https://coding-round.vercel.app',
  },
  {
    name: 'FitTrack',
    blurb:
      'An AI nutrition and fitness tracker: snap a photo and get macros via the Claude API with structured outputs. Hashed-token sessions.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Claude API'],
    repo: 'https://github.com/Anand-8876/fitness-track',
    live: 'https://fitness-track-eta.vercel.app',
  },
  {
    name: 'CamBrain',
    blurb:
      'In-browser computer vision with TensorFlow.js: MobileNet classification, COCO-SSD detection and a webcam-trained KNN classifier, plus a FastAPI training backend.',
    tech: ['React', 'TensorFlow.js', 'FastAPI'],
    repo: 'https://github.com/Anand-8876/cambrain',
  },
  {
    name: 'Rishi Robotics',
    blurb:
      'A course and lesson platform for Python, AI/ML and robotics: a Django REST API serving a Next.js front end with Markdown lessons and syntax-highlighted code.',
    tech: ['Next.js', 'Django', 'DRF'],
    repo: 'https://github.com/Anand-8876/RishiRobotics-Website',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Redux Toolkit', 'Vite', 'MUI', 'Tailwind', 'Three.js'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST', 'Socket.io', 'MongoDB', 'Redis', 'Prisma'] },
  { group: 'Cloud / DevOps', items: ['AWS (EC2, ECR, S3, KMS, Cognito, Lambda, IAM)', 'Docker', 'Nginx', 'GitLab CI/CD'] },
  { group: 'Security', items: ['RBAC & multi-tenant isolation', 'Session/JWT', 'CSP/CSRF/CORS', 'Trivy', 'Gitleaks', 'SBOM'] },
  { group: 'Testing', items: ['Jest', 'Vitest'] },
];
