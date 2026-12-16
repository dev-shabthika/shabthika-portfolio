/**
 * PORTFOLIO DATA CONFIGURATION
 * ----------------------------
 * Edit this file to customize your bio, projects, skills, timeline, and contact links.
 * To add or remove a skill, simply update the `items` array inside `SKILL_CATEGORIES`.
 */

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  type: string;
  year: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  isConceptOnly?: boolean;
  hasInteractiveSnakePreview?: boolean;
  contextNote: string;
}

export interface SkillItem {
  name: string;
  stage: 'Core Foundation' | 'Building With' | 'Exploring';
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  category: 'Internship' | 'Achievement' | 'Education';
  summary: string;
  highlights: string[];
}

export interface JourneyChapter {
  id: string;
  index: string;
  title: string;
  theme: string;
  story: string;
  takeaway: string;
}

export const PERSONAL_INFO = {
  name: 'Shabthika Rai',
  firstName: 'Shabthika',
  greeting: "Hey, I'm Shabthika Rai.",
  tagline: 'Curious mind. Creative soul. Building my way through tech.',
  identity: 'Aspiring Tech Enthusiast · CSE Student · Creative Thinker',
  degree: 'B.E. Computer Science and Engineering',
  yearOfStudy: '2nd Year Student',
  college: 'Anjalai Ammal Mahalingam Engineering College',
  expectedGraduation: '2029',
  heroDescription:
    "I'm a second-year Computer Science student learning by building—exploring Python, data workflows, and web interfaces while turning everyday ideas into practical software.",
  heroImage: '/src/assets/images/hero_creative_studio_1797411284161.jpg',
  heroImageAlt:
    'Minimalist student developer desk with open laptop showing code geometry, spiral wireframe notebook, and ceramic mug in soft window light',
  email: 'shabthikarai@gmail.com',
  linkedin: 'https://linkedin.com/in/shabthika-rai-80a3213a0/',
  github: 'https://github.com/dev-shabthika',
};

export const HERO_ROTATING_PHRASES = [
  'exploring data & analytics.',
  'designing thoughtful web interfaces.',
  'building practical Python tools.',
  'learning through hands-on experimentation.',
];

export const HERO_EXPLORATION_LENSES = [
  {
    id: 'data',
    label: 'Data & Python',
    focus: 'Structured thinking with scripts and dashboards',
    note: 'Built during my internship—turning raw attendance sheets into clear insights with Python, Pandas, and Streamlit.',
  },
  {
    id: 'web',
    label: 'Web Craft',
    focus: 'Responsive layouts and human-centered UI',
    note: 'Practicing HTML, CSS, JavaScript, and React so every idea has an approachable, clean interface.',
  },
  {
    id: 'impact',
    label: 'Real-World Ideas',
    focus: 'Designing solutions beyond the classroom',
    note: 'Conceptualized CuraSaathi for Smart India Hackathon 2026 around low-connectivity healthcare access.',
  },
];

export const ABOUT_PARAGRAPHS = [
  "I'm currently in my second year of B.E. Computer Science and Engineering at Anjalai Ammal Mahalingam Engineering College, graduating in 2029. Like many students figuring out their path in tech, I didn't start with everything mapped out—I started with curiosity.",
  "What excites me most about computer science isn't locking myself into a single label early on, but getting to explore how different pieces fit together: writing clean Python logic, organizing messy data into useful dashboards, and shaping web pages that feel genuinely thoughtful to use.",
  "Every project I build—whether it's an attendance automation tool from my internship, a beginner game that taught me how loops and testing work, or a hackathon concept aimed at accessible healthcare—is a stepping stone. I enjoy experimenting, making mistakes, asking why something broke, and steadily becoming a better problem-solver.",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-attendance-automation',
    number: '01',
    title: 'Student Attendance Automation',
    type: 'Internship Project · Define InfoTech Pvt. Ltd.',
    year: '2026',
    summary:
      'An education analytics application developed during my two-month internship to streamline attendance tracking, validation, shortage detection, and Excel reporting.',
    description:
      'Built during my internship at Define InfoTech Pvt. Ltd., this project replaces manual attendance spreadsheet checks with an automated pipeline. It validates incoming records, flags attendance shortages early, visualizes trends on an interactive dashboard, and exports clean Excel summaries.',
    highlights: [
      'Attendance tracking and automated record validation',
      'Interactive analytics dashboard built with Streamlit & Plotly',
      'Automatic attendance shortage identification for early follow-up',
      'One-click structured Excel report generation',
    ],
    technologies: ['Python', 'Pandas', 'Streamlit', 'Plotly', 'Excel'],
    image: '/src/assets/images/project_attendance_analytics_1797411284811.jpg',
    imageAlt:
      'Tablet showcasing an editorial student attendance analytics dashboard with trend charts and structured student records table',
    githubUrl: 'https://github.com/dev-shabthika/student-attendance-automation',
    contextNote: 'Completed during 2-month internship · 4th place in college internship ranking',
  },
  {
    id: 'curasaathi',
    number: '02',
    title: 'CuraSaathi',
    type: 'Project Concept · Smart India Hackathon 2026',
    year: '2026',
    summary:
      'Connected Care, Anywhere — a healthcare-focused project concept designed for low-connectivity telehealth and more accessible community care.',
    description:
      'CuraSaathi is an early-stage architectural concept crafted for Smart India Hackathon 2026 rather than a fully deployed product. It explores how essential health consultations and patient records can remain reliable when network bandwidth is intermittent or constrained.',
    highlights: [
      'Core concept: Connected Care, Anywhere for underserved areas',
      'Designed around low-connectivity telehealth constraints',
      'Focuses on accessible patient workflows and resilient sync ideas',
      'Presented transparently as a system concept & problem-solving blueprint',
    ],
    technologies: ['System Concept', 'Low-Connectivity Telehealth', 'Healthcare UX', 'SIH 2026'],
    image: '/src/assets/images/project_curasaathi_telehealth_1797411283413.jpg',
    imageAlt:
      'Telehealth tablet on a warm wooden clinic table beside a stethoscope and connectivity diagram',
    isConceptOnly: true,
    contextNote: 'Concept submission for Smart India Hackathon 2026 (not a deployed app)',
  },
  {
    id: 'python-snake-game',
    number: '03',
    title: 'Python Snake Game',
    type: 'Learning Project · Python Fundamentals',
    year: '2025',
    summary:
      'A beginner-friendly Python game built while strengthening core programming fundamentals—focusing on game loop logic, responsive controls, and basic testing.',
    description:
      'Built during my early exploration of Python, this classic Snake implementation helped me connect abstract programming concepts—state updates, collision detection, scoring, and edge-case testing—into something visual and playful.',
    highlights: [
      'Grid-based movement, collision detection, and score state logic',
      'Interactive keyboard-driven gameplay loop',
      'Basic unit/behavior testing to verify game boundaries and growth logic',
    ],
    technologies: ['Python', 'Game Logic', 'Basic Testing'],
    image: '/src/assets/images/project_python_snake_1797411287157.jpg',
    imageAlt:
      'Minimalist retro-modern monitor displaying a geometric cobalt and amber grid Snake game',
    hasInteractiveSnakePreview: true,
    contextNote: 'Hands-on learning milestone in Python logic and testing',
  },
];

/**
 * SKILLS & TECHNOLOGIES
 * ---------------------
 * Easily add, edit, or remove skills in any category below.
 * Stage options: 'Core Foundation' | 'Building With' | 'Exploring'
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages and logic fundamentals I practice with',
    items: [
      {
        name: 'Python',
        stage: 'Building With',
        note: 'Used for automation, data scripts, and game logic',
      },
      {
        name: 'JavaScript',
        stage: 'Exploring',
        note: 'Adding interactivity and logic to browser experiences',
      },
      {
        name: 'C / Problem Solving',
        stage: 'Core Foundation',
        note: 'Academic coursework in data structures and algorithmic thinking',
      },
      {
        name: 'Pandas & Data Logic',
        stage: 'Building With',
        note: 'Cleaning tabular datasets and validating records',
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Crafting clean, responsive browser interfaces',
    items: [
      {
        name: 'HTML5 & Semantic Markup',
        stage: 'Core Foundation',
        note: 'Accessible page structure and clean document hierarchy',
      },
      {
        name: 'CSS3 & Tailwind CSS',
        stage: 'Building With',
        note: 'Responsive layouts, typography, and thoughtful spacing',
      },
      {
        name: 'React',
        stage: 'Exploring',
        note: 'Component-driven UI patterns and interactive state',
      },
      {
        name: 'Streamlit',
        stage: 'Building With',
        note: 'Rapid interactive data dashboards in Python',
      },
    ],
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    subtitle: 'Everyday utilities in my development workflow',
    items: [
      {
        name: 'Git & GitHub',
        stage: 'Building With',
        note: 'Version control, repositories, and project documentation',
      },
      {
        name: 'VS Code',
        stage: 'Core Foundation',
        note: 'Primary code editor for Python and web experiments',
      },
      {
        name: 'Plotly & Excel Reporting',
        stage: 'Building With',
        note: 'Charts, attendance metrics, and automated spreadsheet exports',
      },
    ],
  },
  {
    id: 'other-interests',
    title: 'Other Areas of Interest',
    subtitle: 'Directions I am curious about and actively researching',
    items: [
      {
        name: 'Data Analytics & Visualization',
        stage: 'Building With',
        note: 'Turning raw numbers into clear human-readable patterns',
      },
      {
        name: 'UI / UX & Creative Design',
        stage: 'Exploring',
        note: 'Designing interfaces that feel intuitive and warm',
      },
      {
        name: 'Accessible Tech & Healthcare',
        stage: 'Exploring',
        note: 'Designing practical concepts for low-connectivity communities',
      },
      {
        name: 'Software Testing Basics',
        stage: 'Core Foundation',
        note: 'Verifying edge cases so small programs stay dependable',
      },
    ],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'internship-define',
    period: '2 Months · 2026',
    role: 'Software & Data Intern',
    organization: 'Define InfoTech Pvt. Ltd.',
    category: 'Internship',
    summary:
      'Successfully completed a two-month industry internship focused on building the Student Attendance Automation system.',
    highlights: [
      'Designed and delivered an end-to-end attendance tracking and validation workflow',
      'Built interactive analytics dashboards and automated Excel reporting using Python, Pandas, Streamlit, and Plotly',
      'Gained firsthand experience translating real operational requirements into working code',
    ],
  },
  {
    id: 'college-ranking',
    period: '2026',
    role: '4th Place — College Internship Ranking',
    organization: 'Anjalai Ammal Mahalingam Engineering College',
    category: 'Achievement',
    summary:
      'Recognized in 4th place in the college internship ranking following the successful completion and evaluation of my internship project.',
    highlights: [
      'Evaluated on practical utility, technical execution, and clarity of presentation',
      'Motivated me to keep building real-world tools alongside academic coursework',
    ],
  },
  {
    id: 'sih-concept',
    period: '2026',
    role: 'Smart India Hackathon 2026 Concept',
    organization: 'CuraSaathi Initiative',
    category: 'Achievement',
    summary:
      'Developed the "Connected Care, Anywhere" concept targeting low-connectivity telehealth and accessible community healthcare.',
    highlights: [
      'Explored system constraints around intermittent connectivity and lightweight workflows',
      'Practiced framing user empathy alongside technical architecture',
    ],
  },
  {
    id: 'education-be',
    period: '2025 – 2029 (Expected)',
    role: 'B.E. Computer Science and Engineering',
    organization: 'Anjalai Ammal Mahalingam Engineering College',
    category: 'Education',
    summary:
      'Currently in my 2nd year, building strong computer science fundamentals while actively experimenting across software and web domains.',
    highlights: [
      'Exploring programming logic, data workflows, and frontend engineering',
      'Learning collaboratively through projects, hackathons, and hands-on practice',
    ],
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'curiosity-first',
    index: '01',
    title: 'Not boxed into one stack',
    theme: 'Breadth before specialization',
    story:
      "As a second-year student, I don't believe I need to pick a single narrow lane today. One week I might be cleaning spreadsheet data in Pandas; the next I'm tweaking CSS spacing or sketching a healthcare flow. Every domain teaches me a different way to think.",
    takeaway: 'Curiosity keeps learning joyful instead of mechanical.',
  },
  {
    id: 'learning-from-bugs',
    index: '02',
    title: 'Mistakes are part of the notebook',
    theme: 'Experimenting, breaking, fixing',
    story:
      "My early Python Snake game didn't work smoothly on the first try—collisions misfired and layouts broke. Same with validating edge cases in attendance files. Debugging taught me patience and showed me that errors are just clues, not roadblocks.",
    takeaway: 'Every broken prototype leaves behind sharper intuition.',
  },
  {
    id: 'ideas-to-utility',
    index: '03',
    title: 'Building for real people',
    theme: 'From classroom syntax to practical purpose',
    story:
      'Whether it is saving faculty time with automated attendance shortage reports or imagining how CuraSaathi could help someone on a weak rural connection, I feel most energized when code connects to an actual human problem.',
    takeaway: 'Technology matters most when someone can genuinely rely on it.',
  },
  {
    id: 'steady-growth',
    index: '04',
    title: 'Comfortable being a work in progress',
    theme: 'Always iterating',
    story:
      "I'm honest about where I am: I am a growing developer. There's a huge universe of engineering ahead of me before 2029 and beyond, and I'm excited to keep showing up, asking thoughtful questions, and shipping slightly better work each month.",
    takeaway: 'Consistency beats pretending to know everything.',
  },
];
