export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tag: string;
  status?: string;
  description: string;
  metrics: ProjectMetric[];
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  motif: 'graph' | 'reading';
}

export interface JourneyItem {
  date: string;
  title: string;
  detail: string;
  category: string;
  highlight?: boolean;
}

export const SITE_CONFIG = {
  name: 'LAKKITHA SRI J A',
  shortName: 'LAKKITHA SRI',
  monogram: 'LS',
  subtitle: 'B.Tech IT · AI & Full-Stack Developer',
  location: 'Chennai, India',
  githubHandle: 'Lakkithasri',
  githubUrl: 'https://github.com/Lakkithasri',
  /**
   * Replace with your direct email address before deploying.
   */
  email: 'abilakkibt21@gmail.com',
  emailSubject: 'Internship Opportunity — Software Development / AI Product Engineering',
  summary:
    'Building end-to-end AI systems and resilient full-stack applications — from million-scale graph neural fraud detection to Gemini-powered active-recall learning tools.',
  /**
   * Portrait image displayed inside the Hero frame (stored in /public).
   */
  portraitUrl: '/portrait.jpg',
};

export const HERO_STATS = [
  { value: '2', label: 'Live AI Projects', fullText: '2 Live AI Projects' },
  { value: "'29", label: 'B.Tech IT', fullText: "B.Tech IT '29" },
  { value: 'Open', label: 'For Internships', fullText: 'Open for Internships' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'graphfraud-x',
    index: '01',
    title: 'GraphFraud-X',
    tag: 'AI/ML & Full-Stack',
    status: 'Deployed on Vercel',
    description:
      'End-to-end financial fraud detection platform trained on a 1-million-transaction Kaggle dataset (98.42% accuracy, 0.9974 ROC-AUC).',
    metrics: [
      { value: '98.42%', label: 'Accuracy' },
      { value: '0.9974', label: 'ROC-AUC' },
      { value: '1M', label: 'Transactions' },
    ],
    techStack: [
      'PyTorch Geometric (GraphSAGE)',
      'NetworkX',
      'FastAPI',
      'SQLite',
      'React',
      'Vite',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Lakkithasri/GraphFraud-X',
    /**
     * Replace with your exact Render service URL before deploying.
     */
    liveDemoUrl: 'https://graphfraud-x.vercel.app/',
    motif: 'graph',
  },
  {
    id: 'readwise-ai',
    index: '02',
    title: 'ReadWise-AI',
    tag: 'GenAI & Web App',
    status: 'Gemini API',
    description:
      'Full-stack AI-assisted reading workspace and active-recall learning platform powered by the Google Gemini API.',
    metrics: [
      { value: 'Active', label: 'Recall Engine' },
      { value: 'Gemini', label: 'LLM Powered' },
      { value: 'Full-Stack', label: 'FastAPI + React' },
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'FastAPI',
      'SQLite',
      'Google Gemini API',
    ],
    githubUrl: 'https://github.com/Lakkithasri/ReadWise-AI',
    motif: 'reading',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    date: 'Nov 2026',
    title: 'Remote AI/ML Internship',
    detail: 'Built and deployed GraphFraud-X.',
    category: 'Internship',
    highlight: true,
  },
  {
    date: 'Oct 2026',
    title: 'ReadWise-AI & IIT Madras Certification',
    detail:
      'Published ReadWise-AI & completed NPTEL Computer Organization and Architecture (IIT Madras).',
    category: 'Shipped & Certified',
  },
  {
    date: '2026',
    title: 'Bharatiya Antariksh Hackathon (ISRO)',
    detail: 'Submitted Vision2Graph for the national space-tech innovation challenge.',
    category: 'Hackathon',
  },
  {
    date: 'Ongoing',
    title: 'B.Tech in Information Technology',
    detail: 'Pursuing undergraduate studies in Computer & Information Technology (Chennai, India).',
    category: 'Education',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];
