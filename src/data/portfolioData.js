import arshiyaPortrait from '../assets/arshiya-portrait.jpg';
import mohammadiyaHome from '../assets/mohammadiya-home.jpg';
import mohammadiyaCatalog from '../assets/mohammadiya-catalog.jpg';
import mohammadiyaAi from '../assets/mohammadiya-ai.jpg';
import thedayhrHome from '../assets/thedayhr-home.jpg';
import thedayhrLeave from '../assets/thedayhr-leave.jpg';
import thedayhrFace from '../assets/thedayhr-face.jpg';
import maAdminDashboard from '../assets/ma-admin-dashboard.jpg';
import maAdminProducts from '../assets/ma-admin-products.jpg';
import maAdminInventory from '../assets/ma-admin-inventory.jpg';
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
    subtitle: 'B2B & Retail Commerce Platform for Commercial Vehicle Spares',
    category: 'Commercial Spares · Customer & Operations Platform',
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
      'Built an end-to-end digital commerce platform for Mohammadiya Agencies—a commercial vehicle air brake and industrial pneumatics distributor—connecting a customer mobile storefront, an internal web operations console, and a centralized order and inventory system.',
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
      'Authorized brand showcase, multi-filter catalog search across brands and categories, and seamless cart & wishlist workflows',
      'In-app smart assistant for part lookup, vehicle compatibility checks, specification help, and order inquiries',
      'End-to-end checkout with online and cash-on-delivery options, live delivery tracking, self-service return requests, and instant order alerts',
    ],
    architectureNote:
      'Structured as a unified multi-application system sharing consistent product rules and pricing across the customer storefront and staff console, supporting real-time stock reservation, verified online checkout, automated courier tracking, and guided part discovery.',
    repoUrl: 'https://github.com/arshibegum/MA',
  },
  {
    id: 'ma-admin',
    index: '02',
    title: 'MA ADMIN',
    subtitle: 'Centralized Operations & Catalog Management Console for Mohammadiya Agencies',
    category: 'Operations Console · Inventory & Fulfillment',
    screenLayout: 'desktop',
    image: maAdminDashboard,
    imageAlt: 'MA Admin web operations dashboard for Mohammadiya Agencies',
    screens: [
      {
        id: 'ma-dashboard',
        label: 'Dashboard',
        caption: 'Orders Pipeline & Store Metrics',
        image: maAdminDashboard,
        alt: 'MA Admin dashboard showing orders fulfillment pipeline, catalog metrics, and low stock alerts',
      },
      {
        id: 'ma-products',
        label: 'Products',
        caption: 'Product Catalog & Datasheet Import',
        image: maAdminProducts,
        alt: 'MA Admin products management table with brand/category filters and datasheet import',
      },
      {
        id: 'ma-inventory',
        label: 'Inventory',
        caption: 'Variant Stock Adjustment',
        image: maAdminInventory,
        alt: 'MA Admin inventory adjustment workspace for multi-variant product stock control',
      },
    ],
    description:
      'A centralized web operations console built for Mohammadiya Agencies staff to manage product catalogs, bulk datasheet onboarding, live warehouse inventory, order fulfillment, returns, promotional campaigns, and sales performance in one workspace.',
    technologies: ['Flutter Web', 'Riverpod', 'Node.js', 'Express.js', 'MongoDB', 'Google Gemini API'],
    features: [
      'Unified dashboard tracking sales metrics, order pipelines, low-stock alerts, and fulfillment progress',
      'Automated product onboarding that reads specifications and part details directly from uploaded product datasheets',
      'Two-step stock reservation, reverse pickup scheduling, and real-time return & refund status management',
      'Staff role permissions, discount and banner campaign management, customer review moderation, and system activity logs',
    ],
    architectureNote:
      'Shares live catalog rules and order lifecycles directly with the customer storefront while keeping internal operations protected behind staff role permissions, stock locks, and complete activity audit trails.',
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
      'Full-featured HRMS and workplace messaging app combining biometric & geofenced attendance, manager approvals, payroll, social engagement, and real-time team collaboration in a single responsive mobile/tablet experience.',
    technologies: [
      'Flutter',
      'Dart',
      'Flutter BLoC',
      'RESTful APIs',
      'Face Recognition',
      'Geofencing',
      'SQLite',
      'Flutter Secure Storage',
      'Google ML Kit',
      'GoRouter',
    ],
    features: [
      'Smart Biometric & Geofenced Attendance: Single-tap check-in/out with GPS radius validation, ML Kit liveness checks, server-verified face registration/reset, and Admin kiosk mode.',
      'Complete Workforce Suite: Leave applications & approvals, attendance regularization, overtime, payslips, reimbursements, holiday calendar, and an Engage feed with photo/video posts.',
      'Workplace Chat & Meetings: 1-on-1 DMs, channels with hosted Chatbox SSO integration, calendar meeting scheduling with guest join links, and Audio/Video call UIs with PiP & Bluetooth routing.',
    ],
    modalOverview:
      'Built with Clean Architecture and Flutter BLoC so the app works smoothly with both live staging APIs and offline/demo mode across Android, iOS, and Web.',
    architectureNote:
      'Uses a clean repository layer for all REST API calls, Flutter Secure Storage for encrypted JWT tokens, SQLite for local offline caching and sync, Google ML Kit for live face checks, and 100+ unit and widget tests to verify reliability.',
    modalCapabilities: [
      'Clean State & Offline Sync: Uses Flutter BLoC and local SQLite storage to keep attendance and profile data fast and synced.',
      'Secure Auth & Live APIs: Supports JWT login, automatic session refresh, encrypted token storage, and separate views for Employees, Managers, and Admins.',
      'Biometrics, Maps & Testing: Combines live face detection and server verification with interactive workplace maps, backed by 100+ passing tests.',
    ],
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
      'Developing the TheDayHR workplace app for phones, tablets, and web—bringing daily attendance, face verification, HR approvals, payroll, and team messaging together in one place.',
    responsibilities: [
      'Designed and built separate experiences for Employees, Managers, and Admins, including an Admin portal for employee face registration and daily attendance tracking.',
      'Built the complete attendance and HR workflows—including face and workplace location check-ins, leave applications, manager approvals, overtime, payslips, and expense claims.',
      'Created the Engage social feed and team communication features with 1-on-1 chats, group channels, meeting scheduling, and audio/video call screens, verified across all screen sizes.',
    ],
    focusAreas: [
      'Flutter',
      'Dart',
      'Flutter BLoC',
      'Google ML Kit',
      'Geofencing',
      'SQLite',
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
