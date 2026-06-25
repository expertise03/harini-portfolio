import type {
  ExperienceEntry,
  ProjectEntry,
  SkillCategory,
  EducationEntry,
  AwardEntry,
  AchievementEntry,
  CertificateEntry,
  RecognitionEntry,
  LeadershipEntry,
} from '@/types/portfolio';

// ============================================================
// Experience
// ============================================================
export const experiences: ExperienceEntry[] = [
  {
    company: 'IIT Chennai',
    role: 'AI-ML Intern',
    dateRange: 'May 2026 – Jun 2026',
    responsibilities: [
      'Conducted R&D on AI/ML integration with JAVA and Microservices architecture.',
      'Explored scalable service design patterns for AI model deployment.',
      'Collaborated with research teams on performance benchmarking.',
    ],
  },
  {
    company: 'InLighnX Global Pvt Ltd',
    role: 'AI-ML Intern',
    dateRange: 'Dec 2025 – Mar 2026',
    responsibilities: [
      'Developed and optimised AI/ML pipelines for production environments.',
      'Built data preprocessing and feature engineering workflows.',
      'Contributed to model evaluation and hyperparameter tuning strategies.',
    ],
  },
  {
    company: 'Jyesta Corporation',
    role: 'ML Engineer',
    dateRange: 'Jul 2025 – Sep 2025',
    location: 'Bangalore',
    responsibilities: [
      'Designed and deployed machine learning models for business use-cases.',
      'Implemented data ingestion pipelines and model monitoring dashboards.',
      'Collaborated cross-functionally with product and data teams.',
    ],
  },
  {
    company: 'Recilens Pvt Ltd',
    role: 'AI Intern',
    dateRange: 'Jul 2025 – Nov 2025',
    location: 'Bangalore',
    responsibilities: [
      'Built AI-powered features for the core product platform.',
      'Researched and integrated state-of-the-art NLP and vision models.',
      'Documented model architectures and maintained experiment logs.',
    ],
  },
  {
    company: 'Cognifyz Technologies',
    role: 'FullStack Development Intern',
    dateRange: 'Dec 2025 – Jan 2026',
    responsibilities: [
      'Developed full-stack web features using modern front-end and back-end technologies.',
      'Implemented REST APIs and integrated third-party services.',
      'Participated in code reviews and agile sprint planning.',
    ],
  },
];

// ============================================================
// Projects
// ============================================================
export const projects: ProjectEntry[] = [
  {
    title: 'BudgetIQ',
    category: 'Fintech',
    dateRange: 'Jun 2025 – Sep 2025',
    techBadges: [
      'HTML5',
      'CSS',
      'Bootstrap',
      'JavaScript',
      'PHP',
      'MariaDB',
      'Random Forest',
      'Logistic Regression',
    ],
    description:
      'Personalised financial aid platform featuring an expense & income tracker with smart ML-driven recommendations and a real-time multilingual AI Agent for financial guidance.',
    role: 'Fullstack Development & ML',
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    title: 'Tenant Trust',
    category: 'Trust & Privacy',
    dateRange: 'Oct 2025 – Dec 2025',
    techBadges: [
      'HTML5',
      'CSS',
      'Bootstrap',
      'MongoDB Shell',
      'Boosting',
      'Multivariate Regression',
    ],
    description:
      'Smart RentML — community-based landlord/tenant platform with fraud prediction, legal clause checker, digital agreement generator, and interactive rental visualisations.',
    role: 'Building Chatbot & ML Models',
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    title: 'DreamOps Agentic AI',
    category: 'Agentic AI',
    dateRange: 'Jun 2024 – Aug 2024',
    techBadges: [
      'HTML5',
      'CSS',
      'Bootstrap',
      'Mongosh',
      'MariaDB',
      'ElevenLabs',
      'VAPI',
    ],
    description:
      'Autonomous Agentic AI that resolves server crashes using historical incident data. Leverages voice synthesis and agentic workflows to automate incident response end-to-end.',
    role: 'DL & Agent Building, Backend',
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
];

// ============================================================
// Skills
// ============================================================
export const skills: SkillCategory[] = [
  {
    label: 'Programming',
    skills: ['Python', 'JAVA', 'SQL', 'HTML', 'CSS', 'Javascript'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['Bootstrap', 'Streamlit'],
  },
  {
    label: 'Tools',
    skills: ['Power BI', 'Tableau', 'MongoDB', 'ElevenLabs'],
  },
  {
    label: 'Technologies',
    skills: ['AI/ML', 'API Integration'],
  },
  {
    label: 'Soft Skills',
    skills: [
      'Public Speaking',
      'Leadership',
      'Decision Making',
      'Team Collaboration',
      'Effective Communication',
    ],
  },
  {
    label: 'Languages',
    skills: ['Tamil (Native)', 'English (Proficient)', 'Hindi (Proficient)'],
  },
];

// ============================================================
// Education
// ============================================================
export const education: EducationEntry[] = [
  {
    institution: 'Sri Manakula Vinayagar Engineering College',
    degree: 'B.Tech',
    field: 'Artificial Intelligence & Data Science',
    grade: 'CGPA: 9.33',
    honors: 'Honors: Advanced Web Development',
    dates: '2023 – 2027',
  },
  {
    institution: 'Kendriya Vidyalaya No.1 JIPMER Campus',
    degree: 'HSC',
    field: 'Science',
    grade: '84.8%',
    dates: '2019 – 2020',
  },
  {
    institution: 'Kendriya Vidyalaya No.1 JIPMER Campus',
    degree: 'SSLC',
    field: 'General',
    grade: '93.4%',
    dates: '2021 – 2022',
  },
];

// ============================================================
// Awards
// ============================================================
export const awards: AwardEntry[] = [
  {
    name: '1st Prize — Incubate\'25',
    organisation: 'IIT Bombay × JIPMER MedTech Hackathon',
    icon: '🥇',
  },
  {
    name: '1st Prize — TIC Startup Hackathon',
    organisation: 'TIC',
    icon: '🥇',
  },
  {
    name: '2nd Prize — AI Hackathon Youthfest',
    organisation: 'Youthfest',
    icon: '🥈',
  },
  {
    name: 'NPTEL Star & NPTEL Scholar Award 2025',
    organisation: 'NPTEL / IIT',
    icon: '⭐',
  },
];

// ============================================================
// Achievements
// ============================================================
export const achievements: AchievementEntry[] = [
  {
    title: 'NPTEL Top 1% + Gold Elite — Score 99% in Java Programming',
    organisation: 'NPTEL / IIT',
  },
  {
    title: 'Best Paper Award — IEEE & UNESCO',
    organisation: 'SNS College Coimbatore',
  },
  {
    title: 'L&T Techgium Semi-finalist 2026',
    organisation: 'L&T',
  },
];

// ============================================================
// Certificates
// ============================================================
export const certificates: CertificateEntry[] = [
  {
    name: 'Foundation in AWS Cloud',
    issuer: 'AWS',
    date: '2024',
  },
  {
    name: 'Introduction to Machine Learning',
    issuer: 'NPTEL',
    date: '2024',
  },
  {
    name: 'Programming in JAVA',
    issuer: 'NPTEL',
    date: '2024',
  },
  {
    name: 'Foundation in ML',
    issuer: 'AWS',
    date: '2024',
  },
  {
    name: 'Advanced Machine Learning',
    issuer: 'IBM',
    date: '2025',
  },
];

// ============================================================
// Recognitions
// ============================================================
export const recognitions: RecognitionEntry[] = [
  {
    platform: 'Credly',
    url: 'https://www.credly.com/users/harini-p.191fa623',
    icon: '🏅',
  },
  {
    platform: 'Credly · Pearson',
    url: 'https://www.credly.com/users/harini-p.6b2f3dd2',
    icon: '🎓',
  },
  {
    platform: 'Google Cloud Profile',
    url: 'https://g.dev/Harini2027',
    icon: '☁️',
  },
  {
    platform: 'GDG Member Recognition',
    url: 'https://www.skills.google/profile/badges',
    icon: '🌐',
  },
  {
    platform: 'Google Skills',
    url: 'https://www.skills.google/public_profiles/65d0b8ad-a32d-495c-822c-efbb5fb83e45',
    icon: '⚡',
  },
];

// ============================================================
// Leadership
// ============================================================
export const leadership: LeadershipEntry[] = [
  {
    role: 'Event Organisation & Management Lead',
    organisation: 'Google Developers Groups (GDG)',
    duration: '2025 – 2026',
  },
  {
    role: 'Outreach Lead',
    organisation: 'Unstop',
    duration: '2024 – 2025',
  },
  {
    role: 'Campus Ambassador',
    organisation: 'Quantumard Corporation',
    duration: '2024 – 2025',
  },
];

// ============================================================
// About — hero stats
// ============================================================
export const stats = [
  { value: '9.33', label: 'CGPA' },
  { value: '5+', label: 'Internships' },
  { value: '3', label: 'Projects' },
  { value: 'Top 1%', label: 'NPTEL' },
];
