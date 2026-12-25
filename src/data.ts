// Resume content — synced from Anand_Resume.pdf. Kept truthful and interview-defensible.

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
    phone: '+91 99583 52405',
  },
};

export const stats = [
  { value: '590+', label: 'Commits shipped' },
  { value: '17', label: 'Modules built' },
  { value: '1.6→1.7.5', label: 'Releases' },
  { value: '5', label: 'Roles & internships' },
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
      'Core engineer on "Sutra v3", an enterprise MERN platform running installation, field-service and clinical operations for SSI Mantra surgical robots across hospitals — 590+ commits across releases 1.6–1.7.5.',
      'Built end-to-end modules: field service (incidents with SLA aging, spares/pickup/DOA flows, preventive maintenance, TSR), accessory inventory (store transfers, vendor returns), installations, system transfers, OTP-verified site surveys and proctorship.',
      'Integrated attendance and travel with the HRMS: cron-driven leave sync, OD submission, approval delegation and email alerts.',
      'Built interactive React dashboards (Redux Toolkit, MUI, React Leaflet, Chart.js/Recharts) with drill-downs and Excel/PDF exports.',
      'Designed RESTful APIs and Socket.io real-time notifications/telemetry; secured ~300 APIs via a JWT/bcrypt/RBAC audit.',
      'Built GitLab CI/CD with blue-green deployments, health-check gates and guarded rollback; manage Docker, Nginx and AWS (S3, EC2, Cognito, Lambda, SNS, SES); migrated legacy data to MongoDB via Python.',
      'Built "Sutra Copilot", an AI navigation tool on a local Llama 3 model (Ollama) with OpenCV surgical-camera tracking. Authored LLDs and led on-site client demos and training for surgeons at KGMU Lucknow.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    company: 'SS Innovations International',
    period: 'Mar 2025 — Aug 2025',
    points: [
      'Built hospital-management features with React, Vite and Node.js.',
      'Implemented real-time streaming between users via WebRTC, with Socket.io for signalling.',
    ],
  },
  {
    role: 'SAP Developer Trainee',
    company: 'Plumcot Systems',
    period: 'Sep 2024 — Feb 2025',
    points: [
      'Learned SAP ABAP fundamentals and helped configure, test and document SAP modules under mentorship.',
    ],
  },
  {
    role: 'Software Developer Intern',
    company: 'Doubt Free',
    period: 'Oct 2023 — Mar 2024',
    points: ['Built responsive front-end components with React.js and Next.js, focused on UI/UX.'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'H Care',
    period: 'Sep 2022 — Nov 2022',
    points: ['Helped develop and maintain healthcare software in an agile team.'],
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
    name: 'CodeArena',
    blurb:
      'A DSA practice platform and online judge: 100 problems (arrays to graphs/DP), Monaco editor, progressive unlocks and a leaderboard. A Python/JS judge runs code in a concurrency-limited subprocess pool with time/output/heap limits, cross-checked against reference solutions.',
    tech: ['Node.js', 'Express', 'SQLite', 'JWT', 'Python'],
    repo: 'https://github.com/Anand-8876/codearena',
    live: 'https://coding-round.vercel.app',
  },
  {
    name: 'Nova',
    blurb:
      'A Jarvis-style voice and chat assistant that runs fully offline: a LoRA fine-tuned Qwen3-1.7B (GGUF) on CPU via llama.cpp with streamed replies, Whisper speech-to-text and Piper text-to-speech for hands-free use, and a React console with an audio-reactive Three.js core.',
    tech: ['Python', 'FastAPI', 'llama.cpp', 'Whisper', 'Piper', 'React', 'Three.js'],
    repo: 'https://github.com/Anand-8876/nova-app',
  },
  {
    name: 'FitTrack',
    blurb:
      'An AI nutrition and fitness tracker: log meals by photo, text or entry; Claude API structured outputs itemise calories and macros (including Indian meals). A photo body-fat estimate drives Katch-McArdle targets. DB-backed sessions with hashed tokens and device revocation.',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind', 'Claude API'],
    repo: 'https://github.com/Anand-8876/fitness-track',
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
    name: 'webscan',
    blurb:
      'A single-file, WSTG-aligned web-app security scanner: scope-locked, read-only and non-destructive. Reports security headers, exposed files, endpoint discovery and auth/injection signals.',
    tech: ['Python', 'requests', 'OWASP WSTG'],
    repo: 'https://github.com/Anand-8876/webscan',
  },
  {
    name: 'Niyukti',
    blurb: 'A full-stack job-portal platform for posting, browsing and applying to jobs, plus a voice mock-interview prototype using the Web Speech API.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    repo: 'https://github.com/Anand-8876/Niyukti-JOB-Portal',
  },
  {
    name: 'Resume Builder',
    blurb: 'A dynamic resume-building web app with five templates, live preview and print-to-PDF.',
    tech: ['Next.js', 'TypeScript', 'Tailwind'],
    repo: 'https://github.com/Anand-8876/Resume-builder',
    live: 'https://resume-builder-six-liart.vercel.app',
  },
  {
    name: 'Fitness Plan Tracker',
    blurb: 'An installable PWA for phone and desktop that tracks a daily routine, diet and gym split from a chosen start date: meals, water, sets with last-time hints, weekly weigh-ins and progress charts, all stored on the device.',
    tech: ['JavaScript', 'PWA', 'Service Worker', 'localStorage'],
    repo: 'https://github.com/Anand-8876/fitness-tracker',
    live: 'https://fitness-tracker-opal-two.vercel.app',
  },
  {
    name: 'CamBrain',
    blurb: 'In-browser computer vision with TensorFlow.js: MobileNet classification, COCO-SSD detection and a webcam-trained KNN classifier, plus a FastAPI training backend.',
    tech: ['React', 'TensorFlow.js', 'FastAPI'],
    repo: 'https://github.com/Anand-8876/cambrain',
  },
  {
    name: 'Chat App',
    blurb: 'A real-time messaging app with live, bidirectional communication over Socket.io.',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    repo: 'https://github.com/Anand-8876/chat-app',
  },
  {
    name: 'Skin Cancer Detection',
    blurb: 'An ML image classifier that flags potential skin cancer from images, with a Flask backend.',
    tech: ['Python', 'Flask', 'Deep Learning'],
    repo: 'https://github.com/Anand-8876/skin-cancer-detection',
  },
  {
    name: 'Drowsiness Detection',
    blurb: 'A real-time driver-drowsiness alert system using facial-landmark tracking and the eye-aspect-ratio.',
    tech: ['Python', 'OpenCV', 'dlib'],
    repo: 'https://github.com/Anand-8876/Drowsiness-detection-system',
  },
  {
    name: 'Credit Card Fraud Detection',
    blurb: 'An ML model that flags fraudulent transactions from transaction data (logistic regression).',
    tech: ['Python', 'Jupyter', 'scikit-learn'],
    repo: 'https://github.com/Anand-8876/credit-card-fraud-detection',
  },
  {
    name: 'Rishi Robotics',
    blurb: 'A course and lesson platform for Python, AI/ML and robotics: a Django REST API serving a Next.js front end.',
    tech: ['Next.js', 'Django', 'DRF'],
    repo: 'https://github.com/Anand-8876/RishiRobotics-Website',
  },
];

export type Education = { degree: string; school: string; period: string };

export const education: Education[] = [
  { degree: 'B.Tech, Computer Science & Engineering', school: 'Galgotias University', period: '2020 — 2024' },
  { degree: 'Class XII (Senior Secondary)', school: 'Adarsh Jain Dharmik Siksha Sadan', period: '2018 — 2020' },
  { degree: 'High School Diploma', school: 'Lions Public School', period: '2007 — 2018' },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'SQL'] },
  { group: 'Frontend', items: ['React.js', 'Next.js', 'Redux Toolkit', 'Vite', 'MUI', 'Tailwind', 'React Leaflet', 'Chart.js', 'Recharts', 'HTML5', 'CSS3', 'Sass'] },
  { group: 'Backend & Data', items: ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'WebRTC', 'MongoDB', 'Mongoose', 'Prisma', 'SQLite', 'Zod', 'JWT'] },
  { group: 'DevOps & Cloud', items: ['AWS (S3, EC2, Cognito, Lambda, SNS, SES)', 'Docker', 'Nginx', 'GitLab CI/CD (blue-green)'] },
  { group: 'AI & Specializations', items: ['Claude API', 'Ollama (Llama 3)', 'llama.cpp', 'Whisper', 'OpenCV', 'System Design', 'LLD', 'RBAC & API security'] },
];
