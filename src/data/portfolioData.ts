export interface SkillItem {
  name: string;
  level: string;
  percent: number;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: 'blue' | 'emerald' | 'amber' | 'violet';
  barGradient: string;
  iconBg: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'Frontend' | 'Backend';
  year: string;
  summary: string;
  details: string;
  features: string[];
  tech: string[];
  image: string;
  repoUrl: string;
  demoLabel: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  icon: 'graduation' | 'code' | 'server' | 'target' | 'award';
  iconColor: string;
}

export const PROFILE = {
  firstName: 'Suhaib',
  middleName: 'Ahmed',
  lastName: 'Yasin',
  fullName: 'Suhaib Ahmed Yasin',
  brandFirst: 'Maweel',
  brandLast: 'Dev',
  title: 'Full-Stack Developer',
  subtitle: 'Web Developer',
  location: 'Hargeisa, Somaliland',
  education: 'Telesom Academy Graduate',
  certification: 'Meta Certified Full-Stack Developer',
  availability: 'Available for Opportunities',
  heroSummary:
    'Meta Certified Full-Stack Developer and Telesom Academy graduate based in Hargeisa, Somaliland. Focused on building modern, responsive, and user-friendly web applications.',
  goal: 'To become an accomplished software developer, contribute to innovative technology projects, collaborate with talented professionals, and create impactful digital solutions.',
  portraitUrl: '/assets/aistudio/image_c2784413.png',
  phoneDisplay: '+252 633 095 389',
  phoneRaw: '252633095389',
  whatsappUrl: 'https://wa.me/252633095389',
  email: 'suhaibahmedyasin@gmail.com',
  githubHandle: 'Mawel112',
  githubUrl: 'https://github.com/Mawel112',
  linkedinHandle: 'Dev.mawel',
  linkedinUrl: 'https://www.linkedin.com/in/dev-mawel',
  facebookHandle: 'Suhaib Farhan',
  facebookUrl: 'https://www.facebook.com/search/top?q=Suhaib%20Farhan',
  instagramHandle: 'Suhaib Farhan',
  instagramUrl: 'https://www.instagram.com/suhaibfarhan',
} as const;

export const HERO_STATS = [
  {
    value: '10+',
    label: 'Core Technologies',
    accent: 'text-teal-400',
    icon: 'code' as const,
  },
  {
    value: 'Meta',
    label: 'Certified Full-Stack',
    accent: 'text-cyan-400',
    icon: 'award' as const,
  },
  {
    value: '100%',
    label: 'Responsive Design',
    accent: 'text-violet-400',
    icon: 'smartphone' as const,
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Meta Certified',
    description: 'Full-Stack Developer Certificate',
    icon: 'award' as const,
    color: 'text-cyan-400 bg-cyan-500/10',
  },
  {
    title: 'Telesom Academy',
    description: 'Graduate in Web Development',
    icon: 'graduation' as const,
    color: 'text-emerald-400 bg-emerald-500/10',
  },
  {
    title: 'Database & REST APIs',
    description: 'MongoDB & Backend Architecture',
    icon: 'database' as const,
    color: 'text-violet-400 bg-violet-500/10',
  },
  {
    title: 'Version Control',
    description: 'Git & GitHub Collaboration',
    icon: 'git' as const,
    color: 'text-pink-400 bg-pink-500/10',
  },
];

export const PROFESSIONAL_GOALS = [
  {
    title: 'Build modern and scalable web applications',
    icon: 'rocket' as const,
    badgeBg: 'bg-amber-500',
  },
  {
    title: 'Develop strong frontend and backend engineering skills',
    icon: 'layers' as const,
    badgeBg: 'bg-cyan-500',
  },
  {
    title: 'Solve real-world problems through technology',
    icon: 'lightbulb' as const,
    badgeBg: 'bg-violet-500',
  },
  {
    title: 'Collaborate with developers and technology companies',
    icon: 'users' as const,
    badgeBg: 'bg-blue-500',
  },
];

export const CORE_VALUES = [
  {
    title: 'Clean & Responsive Code',
    description:
      'Every interface is built to be modern, accessible, and smoothly responsive across desktop, tablet, and mobile screens.',
    icon: 'layout' as const,
  },
  {
    title: 'Practical Problem Solving',
    description:
      'Combining creativity, logical thinking, and technical skills to turn real-world needs into dependable digital tools.',
    icon: 'sparkles' as const,
  },
  {
    title: 'Continuous Growth',
    description:
      'Consistently refining programming fundamentals and building new projects to grow into an experienced Software Engineer.',
    icon: 'target' as const,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend & Framework',
    accent: 'blue',
    barGradient: 'from-sky-400 to-cyan-400',
    iconBg: 'bg-sky-500',
    skills: [
      { name: 'HTML5', level: 'Strong', percent: 92 },
      { name: 'CSS3', level: 'Strong', percent: 88 },
      { name: 'JavaScript', level: 'Strong', percent: 85 },
      { name: 'React.js', level: 'Proficient', percent: 82 },
      { name: 'Responsive Design', level: 'Strong', percent: 90 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Database',
    accent: 'emerald',
    barGradient: 'from-emerald-400 to-teal-400',
    iconBg: 'bg-emerald-500',
    skills: [
      { name: 'Node.js', level: 'Proficient', percent: 80 },
      { name: 'Express.js', level: 'Proficient', percent: 80 },
      { name: 'MongoDB', level: 'Proficient', percent: 78 },
      { name: 'REST APIs', level: 'Proficient', percent: 82 },
    ],
  },
  {
    id: 'tools',
    title: 'Version Control & Workflow',
    accent: 'amber',
    barGradient: 'from-amber-400 to-orange-500',
    iconBg: 'bg-amber-500',
    skills: [
      { name: 'Git', level: 'Proficient', percent: 84 },
      { name: 'GitHub', level: 'Proficient', percent: 86 },
      { name: 'UI/UX Implementation', level: 'Strong', percent: 85 },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'task-manager',
    title: 'Task & Workflow Board',
    category: 'Full-Stack',
    year: 'Showcase',
    summary:
      'Interactive task management application for organizing boards, tracking status updates, and collaborating cleanly across teams.',
    details:
      'Designed around the MERN stack architecture (React.js, Node.js, Express.js, MongoDB) to demonstrate structured CRUD workflows, REST API integration, and responsive board state management.',
    features: [
      'RESTful endpoints built with Node.js and Express.js',
      'Structured MongoDB collections for tasks and status lists',
      'Responsive React.js interface for desktop and mobile screens',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: '/src/assets/images/project_task_manager_1797710116393.jpg',
    repoUrl: 'https://github.com/Mawel112',
    demoLabel: 'View Architecture',
  },
  {
    id: 'business-website',
    title: 'Responsive Business Web',
    category: 'Frontend',
    year: 'Showcase',
    summary:
      'Modern company website crafted for desktop and mobile viewports with clean navigation, clear service hierarchy, and fast load times.',
    details:
      'Built to highlight mobile-first CSS3 layout techniques, semantic HTML5 accessibility, and interactive JavaScript components tailored to support local business growth.',
    features: [
      'Semantic HTML5 structure and mobile-first responsive CSS3',
      'Clean service showcase and interactive contact navigation',
      'Optimized cross-browser presentation for phones and laptops',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    image: '/src/assets/images/project_business_web_1797710114046.jpg',
    repoUrl: 'https://github.com/Mawel112',
    demoLabel: 'View Architecture',
  },
  {
    id: 'expense-tracker',
    title: 'Personal Finance Tracker',
    category: 'Full-Stack',
    year: 'Showcase',
    summary:
      'Expense and budget tracking dashboard focused on clear income summaries, categorized spending, and intuitive data entry.',
    details:
      'Demonstrates full-stack state handling with React.js on the client side and Express.js + MongoDB persistence for tracking personal transactions and monthly goals.',
    features: [
      'Transaction recording with instant balance calculations',
      'Category summaries designed for quick visual scanning',
      'Clean component reuse and modular JavaScript logic',
    ],
    tech: ['React.js', 'JavaScript', 'Express.js', 'MongoDB'],
    image: '/src/assets/images/project_expense_tracker_1797710116015.jpg',
    repoUrl: 'https://github.com/Mawel112',
    demoLabel: 'View Architecture',
  },
  {
    id: 'rest-api-platform',
    title: 'REST API & Content Hub',
    category: 'Backend',
    year: 'Showcase',
    summary:
      'Structured backend API service for managing articles, users, and publishing workflows with clean JSON endpoints and Git versioning.',
    details:
      'Showcases backend engineering fundamentals with Node.js, Express.js routing, MongoDB schema modeling, and disciplined Git/GitHub branch workflows.',
    features: [
      'Modular route controllers and structured error handling',
      'Consistent JSON responses for seamless React.js consumption',
      'Clean version history maintained with Git and GitHub',
    ],
    tech: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
    image: '/src/assets/images/project_rest_api_blog_1797710117158.jpg',
    repoUrl: 'https://github.com/Mawel112',
    demoLabel: 'View Architecture',
  },
];

export const LEARNING_JOURNEY: JourneyItem[] = [
  {
    id: 'meta-fullstack-cert',
    title: 'Meta Certified Full-Stack Developer',
    organization: 'Meta · Professional Certificate',
    period: 'Certified',
    description:
      'Earned the Full-Stack Developer Certificate from Meta, validating practical skills across modern frontend interfaces, backend APIs, databases, and version control workflows.',
    icon: 'award',
    iconColor: 'text-cyan-400',
  },
  {
    id: 'telesom-academy',
    title: 'Full-Stack Web Development Graduate',
    organization: 'Telesom Academy · Hargeisa, Somaliland',
    period: 'Graduate',
    description:
      'Completed practical training covering modern frontend design, backend engineering, databases, responsive layouts, and collaborative web development.',
    icon: 'graduation',
    iconColor: 'text-emerald-400',
  },
  {
    id: 'mern-development',
    title: 'Full-Stack Developer',
    organization: 'Independent Practice & Projects',
    period: 'Ongoing',
    description:
      'Building modern, responsive, and user-friendly web applications using HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, and MongoDB.',
    icon: 'code',
    iconColor: 'text-cyan-400',
  },
  {
    id: 'apis-git',
    title: 'REST APIs & Version Control',
    organization: 'Git & GitHub Workflows',
    period: 'Ongoing',
    description:
      'Designing practical RESTful APIs and maintaining clean, collaborative codebases with Git and GitHub version control.',
    icon: 'server',
    iconColor: 'text-violet-400',
  },
  {
    id: 'software-engineer-goal',
    title: 'Growing Into a Software Engineer',
    organization: 'Career Direction',
    period: 'Future Focus',
    description:
      'Collaborating with developers and technology companies to build scalable, impactful digital solutions that solve real-world problems.',
    icon: 'target',
    iconColor: 'text-amber-400',
  },
];
