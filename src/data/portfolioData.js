import dhanushHero from '../assets/dhanush-hero.png';
import dhanushAbout from '../assets/dhanush-about.png';
import hrChatbotPreview from '../assets/projects/hr-ai-chatbot.svg';
import streamSegmentPreview from '../assets/projects/streamsegment-ai.svg';
import hospitalBookingPreview from '../assets/projects/hospital-booking.svg';
import awsCertImg from '../assets/certificates/aws-ai-practitioner.png';
import datacampCertImg from '../assets/certificates/datacamp-associate-data-analyst.jpg';
import internbootCertImg from '../assets/certificates/internboot-web-development.jpg';

/**
 * Portfolio configuration & content.
 * Replace placeholder URLs, resume file, Formspree endpoint, and assets
 * with your live links and real images before deploying.
 */
export const PROFILE = {
  brandName: 'Dhanush R',
  heroGreeting: 'Hi I am',
  heroRole: 'Software Developer',
  heroWord: 'DHANUSH',
  // Middle letters (0-based indices) rendered as outline-only in front of the portrait
  heroOutlineIndices: [2, 3, 4], // "A", "N", "U"
  email: 'dhanushraju75@gmail.com',
  location: 'Coimbatore, India',
  heroTaglineLeft: 'Building Full-Stack and AI-Powered Applications',
  heroTaglineRight:
    'Computer Science student seeking a Software Developer role.',
  aboutBio:
    'I am a motivated and adaptable Computer Science student with knowledge of Java, Python, SQL, HTML, CSS and JavaScript. I want to use my skills to develop innovative solutions and grow in software development.',
  heroPortrait: dhanushHero,
  aboutPortrait: dhanushAbout,
  isPortraitPlaceholder: false,
  resumeUrl: '/Dhanush-R-Resume.pdf',
  resumeFileName: 'Dhanush-R-Resume.pdf',
  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/DhanushR-07',
      isPlaceholder: false,
    },
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/dhanush-r-5352b135a/',
      isPlaceholder: false,
    },
  },
  // Optional: create a free form at https://formspree.io/ and paste your form ID below.
  // Until then, Contact automatically delivers straight to dhanushraju75@gmail.com via FormSubmit.
  formspreeEndpoint: 'https://formspree.io/f/YOUR_FORMSPREE_FORM_ID',
  formsubmitEndpoint: 'https://formsubmit.co/ajax/dhanushraju75@gmail.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const STATS = [
  { index: '01', value: '3', label: 'Featured Projects' },
  { index: '02', value: '1', label: 'Internship' },
  { index: '03', value: '3', label: 'Certifications' },
];

export const SKILLS = [
  {
    index: '01',
    title: 'Languages',
    summary: 'Core programming languages for software engineering, scripting, and data querying.',
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    index: '02',
    title: 'Web and Frameworks',
    summary: 'Building responsive user interfaces and integrating web services through APIs.',
    items: ['HTML', 'CSS', 'React.js (basic)', 'REST API'],
  },
  {
    index: '03',
    title: 'Databases',
    summary: 'Relational database design, structured queries, and backend data management.',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    index: '04',
    title: 'Tools',
    summary: 'Version control, collaborative repository workflows, and development environment.',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const SOFT_SKILLS = [
  'Problem-solving',
  'Quick learner',
  'Team collaboration',
  'Creativity',
  'Time Management',
];

export const PROJECTS = [
  {
    id: 'hr-ai-chatbot',
    index: '01',
    category: 'Full-Stack · AI Interview Platform',
    title: 'HR AI Chatbot',
    description:
      'Full-stack AI interview bot with JWT login, role-based access, voice input, AI answer evaluation, timed sessions, analytics dashboard and PDF reports.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Claude AI'],
    image: hrChatbotPreview,
    imageAlt: 'Placeholder wireframe preview for HR AI Chatbot interface',
    isPlaceholderImage: true,
    repoUrl: 'https://github.com/DhanushR-07',
    liveUrl: '',
  },
  {
    id: 'streamsegment-ai',
    index: '02',
    category: 'Machine Learning · Recommendation Engine',
    title: 'StreamSegment AI',
    description:
      'OTT audience clustering and recommendation engine analyzing viewing behavior to deliver personalized content suggestions.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'PCA', 'Streamlit'],
    image: streamSegmentPreview,
    imageAlt: 'Placeholder wireframe preview for StreamSegment AI clustering dashboard',
    isPlaceholderImage: true,
    repoUrl: 'https://github.com/DhanushR-07',
    liveUrl: '',
  },
  {
    id: 'hospital-booking',
    index: '03',
    category: 'Full-Stack · Web Application',
    title: 'Hospital Appointment Booking System',
    description:
      'Doctor scheduling web application with user authentication, appointment booking, notifications, responsive UI, and structured backend data handling.',
    tech: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Python'],
    image: hospitalBookingPreview,
    imageAlt: 'Placeholder wireframe preview for Hospital Appointment Booking System',
    isPlaceholderImage: true,
    repoUrl: 'https://github.com/DhanushR-07',
    liveUrl: '',
  },
];

export const EXPERIENCE = [
  {
    index: '01',
    role: 'Web Development Intern',
    company: 'InternBoot',
    period: '15 Sep 2025 – 31 Oct 2025',
    summary:
      'Completed structured training in responsive web design, built To-Do apps and landing pages, deployed a portfolio site, used Git and GitHub, and improved UI/UX, browser compatibility, and performance skills.',
    highlights: [
      'Completed structured training in HTML, CSS, JavaScript, and responsive web design principles.',
      'Developed multiple mini-projects including To-Do applications and landing pages.',
      'Designed and deployed a personal portfolio website showcasing projects and technical skills.',
      'Used Git and GitHub for version control and project management.',
      'Improved UI/UX design, cross-browser compatibility, and performance optimization skills.',
    ],
  },
];

export const EDUCATION = [
  {
    index: '01',
    degree: 'B.E. Computer Science Engineering (RL)',
    institution: 'Rathinam Technical Campus, Coimbatore',
    period: '2023 – 2027',
    score: 'CGPA 7.50',
  },
  {
    index: '02',
    degree: 'HSS & SSLC',
    institution: 'GBHS School, Namakkal District',
    period: '2020 – 2023',
    score: 'HSS 71% · SSLC 100%',
  },
];

export const INTERNSHIP_META = {
  company: 'InternBoot',
  role: 'Web Development Intern',
  period: '15 Sep 2025 – 31 Oct 2025',
  summary:
    'Completed structured training in responsive web design, built To-Do apps and landing pages, deployed a portfolio site, used Git and GitHub, and improved UI/UX, browser compatibility, and performance skills.',
};

export const EXPERIENCE_ROWS = [
  {
    index: '01',
    title: 'Web Development Intern · InternBoot',
    subtitle: '15 Sep 2025 – 31 Oct 2025',
    detail:
      'Completed structured training in HTML, CSS, JavaScript, and responsive web design principles across real frontend assignments.',
  },
  {
    index: '02',
    title: 'Frontend Mini-Projects',
    subtitle: 'HTML · CSS · JavaScript',
    detail:
      'Developed multiple mini-projects including To-Do applications and responsive landing pages to strengthen core frontend skills.',
  },
  {
    index: '03',
    title: 'Portfolio Deployment',
    subtitle: 'Design & Hosting',
    detail:
      'Designed and deployed a personal portfolio website showcasing projects and technical skills.',
  },
  {
    index: '04',
    title: 'Git, GitHub & UI/UX Optimization',
    subtitle: 'Workflow & Performance',
    detail:
      'Gained hands-on experience with version control using Git and GitHub, and improved UI/UX design, cross-browser compatibility, and performance optimization.',
  },
];

export const CERTIFICATIONS = [
  {
    index: '01',
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    tag: 'CLOUD & AI',
    tilt: '-3.5deg',
    image: awsCertImg,
  },
  {
    index: '02',
    title: 'Associate Data Analyst',
    issuer: 'DataCamp',
    tag: 'DATA ANALYTICS',
    tilt: '2.5deg',
    image: datacampCertImg,
  },
  {
    index: '03',
    title: 'Web Development',
    issuer: 'InternBoot',
    tag: 'FRONTEND & GIT',
    tilt: '-2deg',
    image: internbootCertImg,
  },
];
