// ---------------------------------------------------------------------------
// Libya AI Academy — central mock data store.
// All content is local TypeScript data; swap these arrays for API calls when a
// real backend becomes available (see README "Connecting a backend").
// ---------------------------------------------------------------------------

export type ProgramStatus = 'Now Open' | 'Coming Soon' | 'Recommended';

export interface Program {
  id: number;
  slug: string;
  title: string;
  description: string;
  status: ProgramStatus;
  audience: string;
  icon: string; // lucide icon key resolved in components
  catalogFilter?: CourseCategory;
  flagship?: boolean;
}

export const programs: Program[] = [
  {
    id: 1,
    slug: 'one-million',
    title: 'One Million AI-Ready Libyans',
    description:
      'The national flagship program: a six-module journey taking learners from AI literacy to sector-ready practice, aligned with Libya AI Strategy 2026–2030.',
    status: 'Now Open',
    audience: 'All Libyans — students, professionals, public sector',
    icon: 'flag',
    flagship: true,
  },
  {
    id: 2,
    slug: 'ai-foundations',
    title: 'AI Foundations for Everyone',
    description:
      'A friendly, jargon-free introduction to artificial intelligence: what it is, how it works, and how to use it safely in daily life and work.',
    status: 'Now Open',
    audience: 'Students, professionals, general public',
    icon: 'sparkles',
    catalogFilter: 'Beginner',
  },
  {
    id: 3,
    slug: 'prompt-engineering',
    title: 'Prompt Engineering & AI Productivity',
    description:
      'Master the craft of communicating with AI systems — from structured prompting to building personal AI-powered workflows that save hours every week.',
    status: 'Recommended',
    audience: 'Professionals, entrepreneurs, students',
    icon: 'terminal',
    catalogFilter: 'Beginner',
  },
  {
    id: 4,
    slug: 'ai-government',
    title: 'AI for Government Services',
    description:
      'Equipping public-sector teams to modernise citizen services, automate document workflows, and adopt AI responsibly inside government institutions.',
    status: 'Now Open',
    audience: 'Ministries, municipalities, public-sector teams',
    icon: 'landmark',
    catalogFilter: 'Government',
  },
  {
    id: 5,
    slug: 'ai-business',
    title: 'AI for Business & Startups',
    description:
      'Practical AI playbooks for Libyan companies and founders: marketing, operations, customer service, and product innovation with AI at the core.',
    status: 'Now Open',
    audience: 'Entrepreneurs, SMEs, corporate teams',
    icon: 'briefcase',
    catalogFilter: 'Business',
  },
  {
    id: 6,
    slug: 'ai-education',
    title: 'AI for Education',
    description:
      'Helping teachers and universities integrate AI into lesson planning, assessment, and personalised learning — while protecting academic integrity.',
    status: 'Recommended',
    audience: 'Teachers, professors, school leaders',
    icon: 'graduation-cap',
    catalogFilter: 'Education',
  },
  {
    id: 7,
    slug: 'ai-healthcare',
    title: 'AI for Healthcare',
    description:
      'Introducing clinicians and health administrators to AI-assisted triage, medical documentation, and data-driven public health planning.',
    status: 'Coming Soon',
    audience: 'Clinicians, hospital administrators, health NGOs',
    icon: 'heart-pulse',
    catalogFilter: 'Healthcare',
  },
  {
    id: 8,
    slug: 'ai-energy',
    title: 'AI for Energy',
    description:
      'AI applications for Libya’s energy backbone: predictive maintenance, production optimisation, safety monitoring, and the transition to renewables.',
    status: 'Coming Soon',
    audience: 'Oil & gas professionals, utilities, engineers',
    icon: 'zap',
    catalogFilter: 'Energy',
  },
  {
    id: 9,
    slug: 'train-the-trainer',
    title: 'Train-the-Trainer Program',
    description:
      'Building a national corps of certified AI trainers who carry the academy into every city, university, ministry, and community in Libya.',
    status: 'Now Open',
    audience: 'Educators, community leaders, future AI trainers',
    icon: 'users',
    catalogFilter: 'Trainer Track',
  },
];

// ---------------------------------------------------------------------------

export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type CourseCategory =
  | 'Beginner'
  | 'Government'
  | 'Business'
  | 'Education'
  | 'Healthcare'
  | 'Energy'
  | 'Trainer Track';

export interface Course {
  id: number;
  slug: string;
  title: string;
  description: string;
  level: CourseLevel;
  category: CourseCategory;
  duration: string;
  lessons: number;
  certificate: boolean;
  progress: number; // 0–100, mock learner progress
  icon: string;
}

export const courses: Course[] = [
  {
    id: 1,
    slug: 'ai-foundations',
    title: 'AI Foundations',
    description:
      'What AI is, how modern models work, and how to use them confidently and safely.',
    level: 'Beginner',
    category: 'Beginner',
    duration: '4 weeks',
    lessons: 12,
    certificate: true,
    progress: 58,
    icon: 'sparkles',
  },
  {
    id: 2,
    slug: 'prompt-engineering',
    title: 'Prompt Engineering',
    description:
      'Structured prompting techniques, iteration strategies, and reusable prompt libraries.',
    level: 'Beginner',
    category: 'Beginner',
    duration: '3 weeks',
    lessons: 10,
    certificate: true,
    progress: 100,
    icon: 'terminal',
  },
  {
    id: 3,
    slug: 'ai-for-work',
    title: 'AI for Work',
    description:
      'Automate reports, emails, research, and planning with AI-powered daily workflows.',
    level: 'Intermediate',
    category: 'Business',
    duration: '4 weeks',
    lessons: 11,
    certificate: true,
    progress: 25,
    icon: 'briefcase',
  },
  {
    id: 4,
    slug: 'ai-for-government',
    title: 'AI for Government',
    description:
      'Citizen-service chat assistants, document intelligence, and responsible public-sector AI.',
    level: 'Intermediate',
    category: 'Government',
    duration: '5 weeks',
    lessons: 14,
    certificate: true,
    progress: 0,
    icon: 'landmark',
  },
  {
    id: 5,
    slug: 'ai-for-business',
    title: 'AI for Business',
    description:
      'AI-driven marketing, customer support, financial analysis, and startup product design.',
    level: 'Intermediate',
    category: 'Business',
    duration: '4 weeks',
    lessons: 12,
    certificate: true,
    progress: 0,
    icon: 'trending-up',
  },
  {
    id: 6,
    slug: 'ai-for-education',
    title: 'AI for Education',
    description:
      'Lesson design, personalised tutoring, assessment support, and academic-integrity practice.',
    level: 'Intermediate',
    category: 'Education',
    duration: '4 weeks',
    lessons: 10,
    certificate: true,
    progress: 0,
    icon: 'graduation-cap',
  },
  {
    id: 7,
    slug: 'ai-for-healthcare',
    title: 'AI for Healthcare',
    description:
      'Clinical documentation, triage assistants, and data-driven public-health decision making.',
    level: 'Advanced',
    category: 'Healthcare',
    duration: '5 weeks',
    lessons: 13,
    certificate: true,
    progress: 0,
    icon: 'heart-pulse',
  },
  {
    id: 8,
    slug: 'ai-for-energy',
    title: 'AI for Energy',
    description:
      'Predictive maintenance, production analytics, and safety AI for Libya’s energy sector.',
    level: 'Advanced',
    category: 'Energy',
    duration: '5 weeks',
    lessons: 12,
    certificate: true,
    progress: 0,
    icon: 'zap',
  },
  {
    id: 9,
    slug: 'trainer-certification',
    title: 'AI Trainer Certification',
    description:
      'Facilitation skills, curriculum mastery, and community teaching for future AI trainers.',
    level: 'Advanced',
    category: 'Trainer Track',
    duration: '6 weeks',
    lessons: 16,
    certificate: true,
    progress: 0,
    icon: 'users',
  },
];

// ---------------------------------------------------------------------------

export interface Lesson {
  id: number;
  courseId: number;
  module: number;
  title: string;
  duration: string;
  completed: boolean;
}

export const lessons: Lesson[] = [
  { id: 1, courseId: 1, module: 1, title: 'What is Artificial Intelligence?', duration: '12 min', completed: true },
  { id: 2, courseId: 1, module: 1, title: 'A Short History of AI', duration: '9 min', completed: true },
  { id: 3, courseId: 1, module: 1, title: 'How Machine Learning Works', duration: '14 min', completed: true },
  { id: 4, courseId: 1, module: 1, title: 'Understanding Large Language Models', duration: '15 min', completed: false },
  { id: 5, courseId: 1, module: 2, title: 'AI in Everyday Life', duration: '10 min', completed: false },
  { id: 6, courseId: 1, module: 2, title: 'AI Opportunities for Libya', duration: '13 min', completed: false },
  { id: 7, courseId: 1, module: 2, title: 'Risks, Limits & Misconceptions', duration: '11 min', completed: false },
  { id: 8, courseId: 1, module: 3, title: 'Your First AI Conversation', duration: '16 min', completed: false },
  { id: 9, courseId: 1, module: 3, title: 'Evaluating AI Answers Critically', duration: '12 min', completed: false },
  { id: 10, courseId: 1, module: 3, title: 'Responsible & Ethical AI Use', duration: '14 min', completed: false },
  { id: 11, courseId: 1, module: 3, title: 'Building an AI Learning Habit', duration: '8 min', completed: false },
  { id: 12, courseId: 1, module: 3, title: 'Foundations Assessment', duration: '20 min', completed: false },
];

export interface TranscriptLine {
  time: string;
  text: string;
}

export const sampleTranscript: TranscriptLine[] = [
  {
    time: '00:00',
    text: 'Welcome to Libya AI Academy. I am your AI tutor, and today we begin with the most important question of all: what exactly is artificial intelligence?',
  },
  {
    time: '00:42',
    text: 'Artificial intelligence is the science of building computer systems that can perform tasks which normally require human intelligence — understanding language, recognising images, making decisions, and learning from experience.',
  },
  {
    time: '01:58',
    text: 'Modern AI systems learn from data. Instead of being programmed with fixed rules, they discover patterns from millions of examples — this is called machine learning.',
  },
  {
    time: '03:15',
    text: 'The AI tools you will use in this academy are built on large language models. They can read, write, summarise, translate, and reason with text — in Arabic, English, and dozens of other languages.',
  },
  {
    time: '04:40',
    text: 'For Libya, AI is a national opportunity: better public services, stronger businesses, smarter classrooms, and new careers for a new generation.',
  },
  {
    time: '05:55',
    text: 'In the next lesson we will look at how these systems developed — and why the current moment is unlike any before it. See you there.',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
}

export const sampleQuiz: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is the core idea behind machine learning?',
    options: [
      'Programming fixed rules for every situation',
      'Systems that learn patterns from data and examples',
      'Robots that physically imitate humans',
      'Storing information in large databases',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    question: 'Which of these is a responsible way to use AI answers?',
    options: [
      'Accept every answer without question',
      'Never use AI for important work',
      'Verify important facts and apply critical thinking',
      'Only use AI in English',
    ],
    correctIndex: 2,
  },
  {
    id: 3,
    question: 'Large language models are primarily trained to work with…',
    options: ['Electricity grids', 'Text and language', 'Satellite images only', 'Spreadsheets only'],
    correctIndex: 1,
  },
];

export interface ChatMessage {
  id: number;
  role: 'user' | 'ai';
  text: string;
}

export const sampleChat: ChatMessage[] = [
  { id: 1, role: 'user', text: 'How can AI help students in Libya?' },
  {
    id: 2,
    role: 'ai',
    text: 'AI can help students summarize lessons, practice languages, research topics, build projects, and prepare for future careers — but it should be used responsibly and with critical thinking.',
  },
  { id: 3, role: 'user', text: 'Can I use AI in Arabic?' },
  {
    id: 4,
    role: 'ai',
    text: 'Absolutely. Modern AI models understand and write Arabic very well. Throughout this academy you can practice prompting in Arabic, English, or both — whichever helps you learn faster.',
  },
];

// ---------------------------------------------------------------------------

export interface Certificate {
  id: number;
  title: string;
  earned: boolean;
  dateEarned?: string;
  verificationId?: string;
  progress: number; // 0–100
  accent: 'emerald' | 'gold' | 'navy';
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: 'AI Foundations Certificate',
    earned: true,
    dateEarned: 'May 18, 2026',
    verificationId: 'LAA-2026-AF-004821',
    progress: 100,
    accent: 'emerald',
  },
  {
    id: 2,
    title: 'Prompt Engineering Certificate',
    earned: true,
    dateEarned: 'June 22, 2026',
    verificationId: 'LAA-2026-PE-003147',
    progress: 100,
    accent: 'gold',
  },
  {
    id: 3,
    title: 'AI Productivity & Workflows Certificate',
    earned: false,
    progress: 64,
    accent: 'navy',
  },
  {
    id: 4,
    title: 'Responsible AI & Ethics Certificate',
    earned: false,
    progress: 30,
    accent: 'emerald',
  },
];

// ---------------------------------------------------------------------------

export const studentProgress = {
  name: 'Faress',
  enrolledProgram: 'One Million AI-Ready Libyans',
  programProgress: 42,
  completedModules: [1, 2],
  currentModule: 3,
  learningStreak: 12,
  hoursThisWeek: 6.5,
  weeklyGoalHours: 8,
  nextLesson: {
    courseId: 1,
    lessonId: 4,
    title: 'Understanding Large Language Models',
    course: 'AI Foundations',
    duration: '15 min',
  },
  weeklyActivity: [
    { day: 'Sat', minutes: 45 },
    { day: 'Sun', minutes: 70 },
    { day: 'Mon', minutes: 30 },
    { day: 'Tue', minutes: 85 },
    { day: 'Wed', minutes: 55 },
    { day: 'Thu', minutes: 95 },
    { day: 'Fri', minutes: 10 },
  ],
};

export const programModules = [
  {
    id: 1,
    title: 'AI Foundations',
    description: 'Core concepts, history, and confident first use of modern AI tools.',
    lessons: 12,
    weeks: 4,
    icon: 'sparkles',
  },
  {
    id: 2,
    title: 'Prompt Engineering',
    description: 'Structured prompting, iteration, and building a personal prompt library.',
    lessons: 10,
    weeks: 3,
    icon: 'terminal',
  },
  {
    id: 3,
    title: 'AI Productivity & Workflows',
    description: 'Automating research, writing, planning, and analysis in daily work.',
    lessons: 11,
    weeks: 4,
    icon: 'workflow',
  },
  {
    id: 4,
    title: 'Sector AI Applications',
    description: 'Applied tracks for government, business, education, healthcare, and energy.',
    lessons: 14,
    weeks: 5,
    icon: 'building',
  },
  {
    id: 5,
    title: 'Responsible AI & Ethics',
    description: 'Bias, privacy, safety, and the values guiding trustworthy AI in Libya.',
    lessons: 8,
    weeks: 2,
    icon: 'shield',
  },
  {
    id: 6,
    title: 'AI Builders & Trainers',
    description: 'Capstone projects and the pathway to becoming a certified AI trainer.',
    lessons: 12,
    weeks: 4,
    icon: 'users',
  },
];

// ---------------------------------------------------------------------------

export const impact = {
  goal: 1000000,
  learnersEnrolled: 52340,
  certificatesIssued: 18760,
  trainersCertified: 640,
  citiesReached: 27,
  publicSectorTeams: 85,
  womenParticipation: 46,
  youthParticipation: 61,
  sectors: [
    { name: 'Government', learners: 9800, icon: 'landmark' },
    { name: 'Education', learners: 14300, icon: 'graduation-cap' },
    { name: 'Business & Startups', learners: 11200, icon: 'briefcase' },
    { name: 'Healthcare', learners: 6200, icon: 'heart-pulse' },
    { name: 'Energy', learners: 4900, icon: 'zap' },
    { name: 'Civil Society & NGOs', learners: 5940, icon: 'hand-heart' },
  ],
  cities: [
    { name: 'Tripoli', learners: 16400 },
    { name: 'Benghazi', learners: 11900 },
    { name: 'Misrata', learners: 6800 },
    { name: 'Sebha', learners: 3400 },
    { name: 'Zawiya', learners: 2900 },
    { name: 'Bayda', learners: 2300 },
  ],
};

// ---------------------------------------------------------------------------

export interface PartnerTrack {
  id: number;
  title: string;
  audience: string;
  description: string;
  benefits: string[];
  icon: string;
}

export const partnerTracks: PartnerTrack[] = [
  {
    id: 1,
    title: 'For Ministries',
    audience: 'Government institutions',
    description:
      'Launch AI-readiness programs for your teams and co-design AI curricula for citizen services.',
    benefits: ['Dedicated public-sector cohorts', 'Policy & strategy workshops', 'Progress dashboards per ministry'],
    icon: 'landmark',
  },
  {
    id: 2,
    title: 'For Universities & Schools',
    audience: 'Education institutions',
    description:
      'Bring the academy into classrooms with campus cohorts, faculty training, and student challenges.',
    benefits: ['Campus ambassador program', 'Faculty train-the-trainer seats', 'Co-branded certificates'],
    icon: 'graduation-cap',
  },
  {
    id: 3,
    title: 'For Companies',
    audience: 'Private sector',
    description:
      'Upskill your workforce with sector-specific AI tracks and sponsor cohorts in your industry.',
    benefits: ['Corporate learning cohorts', 'Talent pipeline access', 'Brand visibility on the platform'],
    icon: 'briefcase',
  },
  {
    id: 4,
    title: 'For NGOs',
    audience: 'Civil society',
    description:
      'Extend AI literacy into communities — including women, youth, and underserved regions.',
    benefits: ['Community training kits', 'Grant-ready program reporting', 'Local-language materials'],
    icon: 'hand-heart',
  },
  {
    id: 5,
    title: 'For Trainers',
    audience: 'Educators & community leaders',
    description:
      'Get certified as an official Libya AI Academy trainer and lead cohorts in your city.',
    benefits: ['Certified trainer credential', 'Teaching toolkit & curriculum', 'National trainer network'],
    icon: 'users',
  },
  {
    id: 6,
    title: 'For Sponsors',
    audience: 'Donors & development partners',
    description:
      'Fund scholarships, city launches, and infrastructure for the one-million-learner mission.',
    benefits: ['Named scholarship funds', 'Transparent impact reports', 'Recognition across the platform'],
    icon: 'award',
  },
];

export const partnerLogos = [
  'Ministry of Education',
  'Ministry of Labour',
  'University of Tripoli',
  'Benghazi University',
  'Libya Telecom',
  'National Oil Corporation',
  'Central Bank of Libya',
  'UNDP Libya',
];
