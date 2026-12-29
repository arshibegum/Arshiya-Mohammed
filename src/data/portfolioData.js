import arshiyaPortrait from '../assets/arshiya-portrait.jpg';
import mohammadiyaHome from '../assets/mohammadiya-home.jpg';
import mohammadiyaCatalog from '../assets/mohammadiya-catalog.jpg';
import mohammadiyaAi from '../assets/mohammadiya-ai.jpg';
import thedayhrHome from '../assets/thedayhr-home.jpg';
import thedayhrLeave from '../assets/thedayhr-leave.jpg';
import thedayhrFace from '../assets/thedayhr-face.jpg';
import maAdminImg from '../assets/project-ma-admin.jpg';
import certMongodb from '../assets/certs/cert-mongodb.png';
import certGithub from '../assets/certs/cert-github.png';
import certSql from '../assets/certs/cert-sql.png';
import certOracle from '../assets/certs/cert-oracle.png';
import certPostman from '../assets/certs/cert-postman.png';

export const PERSONAL_INFO = {
  name: 'ARSHIYA MOHAMMED',
  shortName: 'Arshiya Mohammed',
  monogram: 'AM',
  portrait: arshiyaPortrait,
  title: 'Full-Stack & Flutter Developer',
  tagline: 'I build intuitive Flutter applications and meaningful digital experiences.',
  graduationYear: '2027',
  availability: 'Available for Software & Flutter Jobs · Batch of 2027',
  phone: '+91 9885911100',
  email: 'arshiyamohammed0530@gmail.com',
  emailIsPlaceholder: false,
  // Get a free instant access key at https://web3forms.com using arshiyamohammed0530@gmail.com
  web3formsKey: '',
  location: 'Andhra Pradesh, India',
  resumePath: `${import.meta.env.BASE_URL}Arshiya_Mohammed_Resume.pdf`,
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/arshibegum',
      handle: '@arshibegum',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mohammed-arshiya',
      handle: 'in/mohammed-arshiya',
      isPlaceholder: false,
    },
  },
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_INTERESTS = [
  'Clean Architecture & Repository Pattern',
  'Riverpod & Melos Monorepos',
  'JWT & Role-Based Access Control',
  'Google Gemini AI Automation',
  'Biometric & Offline-First Systems',
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    index: '01',
    category: 'Languages',
    summary: 'Core programming and query languages across mobile, backend, and systems.',
    items: ['Dart', 'Java', 'JavaScript', 'SQL', 'C'],
  },
  {
    id: 'frontend',
    index: '02',
    category: 'Frontend & Mobile',
    summary: 'Cross-platform mobile and web interfaces across Android, iOS, and Web.',
    items: ['Flutter (Android, iOS, Web)', 'Material Design 3', 'Responsive UI Design', 'Riverpod'],
  },
  {
    id: 'backend',
    index: '03',
    category: 'Backend & APIs',
    summary: 'Resilient server-side APIs, token security, and role-scoped authorization.',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'Role-Based Access Control (RBAC)'],
  },
  {
    id: 'databases',
    index: '04',
    category: 'Databases & Storage',
    summary: 'Document stores, relational databases, high-speed caching, and encrypted storage.',
    items: ['MongoDB', 'SQL', 'Flutter Secure Storage', 'Redis'],
  },
  {
    id: 'cloud',
    index: '05',
    category: 'Cloud, AI & Integrations',
    summary: 'Generative AI automation, real-time notifications, and third-party gateways.',
    items: ['Google Gemini API', 'Firebase Cloud Messaging (FCM)'],
  },
  {
    id: 'tools',
    index: '06',
    category: 'Architecture & Tools',
    summary: 'Modular engineering patterns, version control, API testing, and daily developer tooling.',
    items: [
      'Clean Architecture',
      'Repository Pattern',
      'Melos Monorepo',
      'Git & GitHub',
      'Postman',
      'VS Code & Android Studio',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'mohammadiya-agencies',
    index: '01',
    title: 'MOHAMMADIYA AGENCIES',
    subtitle: 'Full-Stack E-Commerce Platform',
    category: 'Melos Monorepo · Mobile & Backend',
    image: mohammadiyaHome,
    imageAlt: 'Mohammadiya Agencies Flutter mobile application screens',
    screens: [
      {
        id: 'home',
        label: 'Storefront',
        caption: 'Home & Authorised Brands',
        image: mohammadiyaHome,
        alt: 'Mohammadiya Agencies app home screen showing authorised brands and categories',
      },
      {
        id: 'catalog',
        label: 'Catalog',
        caption: 'Product Catalog & Filtering',
        image: mohammadiyaCatalog,
        alt: 'Mohammadiya Agencies app catalog view with brand filter and product cards',
      },
      {
        id: 'assistant',
        label: 'AI Assistant',
        caption: 'In-App Assistant & Quick Actions',
        image: mohammadiyaAi,
        alt: 'Mohammadiya Agencies app Gemini AI assistant screen with quick actions',
      },
    ],
    description:
      'Architected a modular Melos monorepo housing a Riverpod Flutter customer mobile app, Firebase-hosted Flutter Web admin console, and decoupled Node.js/Express.js backend.',
    technologies: [
      'Flutter',
      'Dart',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Google Gemini API',
      'Razorpay',
      'Redis',
      'FCM',
    ],
    features: [
      'Architected a Melos monorepo unifying a Riverpod mobile app, Flutter Web admin dashboard, and Node.js/Express.js backend',
      'Integrated the Google Gemini API to automate datasheet product onboarding and power an in-app compatibility assistant',
      'Implemented JWT/RBAC APIs, Razorpay payment verification, Redis caching, inventory locking, and FCM push alerts',
    ],
    architectureNote:
      'Modular Melos monorepo sharing domain models across the Riverpod Flutter storefront and Firebase-hosted Flutter Web console, backed by JWT/RBAC Node.js APIs, Redis caching, Razorpay verification, and Gemini datasheet parsing.',
    repoUrl: 'https://github.com/arshibegum/MA',
  },
  {
    id: 'ma-admin',
    index: '02',
    title: 'MA ADMIN',
    subtitle: 'Firebase-Hosted Admin Web Console for Mohammadiya Agencies',
    category: 'Flutter Web · Operations Console',
    image: maAdminImg,
    imageAlt: 'MA Admin administrative dashboard interface for Mohammadiya Agencies on desktop and tablet',
    description:
      'The centralized Firebase-hosted Flutter Web administrative dashboard for the Mohammadiya Agencies platform—managing catalog inventory, orders, product datasheet onboarding, and sales metrics.',
    technologies: ['Flutter Web', 'Riverpod', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API'],
    features: [
      'Centralized inventory, orders, and sales metrics dashboard',
      'Automated datasheet parsing powered by Google Gemini API',
      'Two-phase inventory locking & stock control workflows',
      'Role-Based Access Control (RBAC) & JWT-secured API operations',
    ],
    architectureNote:
      'Housed inside the Mohammadiya Agencies Melos monorepo as the administrative Flutter Web console, sharing repository abstractions with the mobile client and communicating with the Node.js/Express.js backend.',
    repoUrl: 'https://github.com/arshibegum/MA',
  },
  {
    id: 'thedayhr',
    index: '03',
    title: 'THEDAYHR',
    subtitle: 'Cross-Platform HRMS & Messaging Mobile App',
    category: 'Clean Architecture · Mobile HRMS',
    image: thedayhrHome,
    imageAlt: 'TheDayHR Flutter HRMS mobile application screens',
    screens: [
      {
        id: 'hr-home',
        label: 'HRMS Home',
        caption: 'Attendance & Payslip Overview',
        image: thedayhrHome,
        alt: 'TheDayHR app home screen showing attendance, payslip, and IT declaration cards',
      },
      {
        id: 'hr-leave',
        label: 'Leave Management',
        caption: 'Team Approvals & Leave Filters',
        image: thedayhrLeave,
        alt: 'TheDayHR leave management screen with team approvals and status tabs',
      },
      {
        id: 'hr-face',
        label: 'Face Attendance',
        caption: 'Face Recognition Check-In / Out',
        image: thedayhrFace,
        alt: 'TheDayHR face recognition attendance sign in and sign out screen',
      },
    ],
    description:
      'Engineered a cross-platform HRMS and messaging mobile application (Android, iOS, Web) using Clean Architecture repository abstractions, local persistence, encrypted token storage, and biometric attendance.',
    technologies: [
      'Flutter',
      'Dart',
      'RESTful APIs',
      'Biometric Face Verification',
      'Geofencing',
      'Flutter Secure Storage',
    ],
    features: [
      'Engineered a cross-platform HRMS and messaging app (Android, iOS, Web) using Clean Architecture repositories, JWT authentication, and encrypted token storage',
      'Built on-device facial recognition attendance with liveness checks, Admin face registration, and branch geofence validation',
      'Delivered Leave, Payslips, Overtime, Engage feed, and Chat/Calendar modules backed by 100+ unit and widget tests',
    ],
    architectureNote:
      'Built on Clean Architecture repository abstractions supporting demo and live staging REST APIs, encrypted JWT session storage via Flutter Secure Storage, biometric liveness verification, and 100+ unit and widget tests.',
    repoUrl: 'https://github.com/arshibegum/TheDayHR',
  },
];

export const EXPERIENCE = [
  {
    id: 'thedayhr',
    role: 'Mobile App Developer',
    organization: 'TheDayHR (HRMS App)',
    period: 'December 2026 – Present',
    status: 'Ongoing',
    repoUrl: 'https://github.com/arshibegum/TheDayHR',
    description:
      'Engineered a cross-platform HRMS and messaging mobile application across Android, iOS, and Web using Clean Architecture repositories, JWT authentication, biometric attendance, and end-to-end HR workflows.',
    responsibilities: [
      'Engineered a cross-platform HRMS and messaging app (Android, iOS, Web) using Clean Architecture repositories, JWT authentication, and encrypted token storage.',
      'Built on-device facial recognition attendance with liveness checks, Admin face registration, and branch geofence validation.',
      'Delivered Leave, Payslips, Overtime, Engage feed, and Chat/Calendar modules backed by 100+ unit and widget tests.',
    ],
    focusAreas: [
      'Flutter',
      'Dart',
      'RESTful APIs',
      'Biometric Face Verification',
      'Geofencing',
      'Flutter Secure Storage',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology in Computer Science & Engineering',
  institution: 'Aditya Engineering College',
  location: 'Surampalem, Andhra Pradesh',
  period: '2023 – 2027',
  cgpa: '8.51 / 10.0',
};

export const EDUCATION_TIMELINE = [
  {
    id: 'aditya-engineering-college',
    institution: 'Aditya Engineering College',
    location: 'Surampalem, Andhra Pradesh',
    isCurrent: true,
    program: 'Bachelor of Technology in Computer Science & Engineering',
    scoreText: 'CGPA: 8.51 / 10.0',
    highlights: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Flutter & Backend Systems',
    ],
  },
  {
    id: 'tirumala-junior-college',
    institution: 'Tirumala Junior College',
    location: 'Andhra Pradesh',
    isCurrent: false,
    program: 'Higher Secondary Education (MPC — Mathematics, Physics, Chemistry)',
    scoreText: 'Percentage: 95.0%',
    highlights: ['Mathematics', 'Physics', 'Chemistry'],
  },
];

export const CERTIFICATIONS_INFO = {
  items: [
    {
      id: 'mongodb',
      index: '01',
      issuer: 'MongoDB, Inc.',
      title: 'MongoDB Certified Associate Developer',
      date: 'Issued 04 Mar 2026',
      credentialId: 'License #MDBess6c3d8u5',
      image: certMongodb,
      imageClass: 'object-cover',
      verifyUrl: null,
    },
    {
      id: 'github-foundations',
      index: '02',
      issuer: 'Microsoft · GitHub',
      title: 'GitHub Foundations Certification',
      date: 'Earned 22 Mar 2026 · Valid to Mar 2028',
      credentialId: 'ID: EF580C115B1097A0 · 3MD4BA-B74793',
      image: certGithub,
      imageClass: 'object-cover object-center',
      verifyUrl:
        'https://learn.microsoft.com/en-us/users/arshiyamohammed-4068/credentials/certification/github-foundations?tab=credentials-tab',
    },
    {
      id: 'hackerrank-sql',
      index: '03',
      issuer: 'HackerRank',
      title: 'SQL (Intermediate / Advanced)',
      date: 'Earned 30 Jul 2026',
      credentialId: 'ID: 964DA40126BF',
      image: certSql,
      imageClass: 'object-cover',
      verifyUrl: null,
    },
    {
      id: 'oracle-java',
      index: '04',
      issuer: 'Oracle University',
      title: 'Oracle Certified Foundations Associate, Java',
      date: 'Issued 13 May 2025',
      credentialId: 'ID: 101572643JAVA8OJA',
      image: certOracle,
      imageClass: 'object-cover',
      verifyUrl: null,
    },
    {
      id: 'postman-api',
      index: '05',
      issuer: 'Postman',
      title: 'Postman API Fundamentals Student Expert',
      date: 'Awarded 21 Jan 2026',
      credentialId: 'Verified Student Expert',
      image: certPostman,
      imageClass: 'object-cover object-top',
      verifyUrl: null,
    },
  ],
};
