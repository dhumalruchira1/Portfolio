// ---------------------------------------------------------------------------
// All personal content lives here.
// Anything marked TODO / placeholder was not supplied — fill it in and the UI
// updates automatically. Empty links render as clearly-labelled placeholders.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Ruchira Dhumal',
  firstName: 'Ruchira',
  initials: 'RD',
  headline: "Hi, I'm Ruchira Dhumal",
  subtitle: 'Building Digital Experiences Through Code & Creativity.',
  roles: ['Full Stack Developer', 'MCA Student', 'AI & ML Enthusiast'],
  role: 'MCA Student | Aspiring Full Stack Developer',
  availability: 'Open to internships & collaborations',
  description:
    'MCA student and aspiring full stack developer who loves turning ideas into fast, accessible and thoughtfully designed web applications. I enjoy building end-to-end products while exploring artificial intelligence, machine learning and cloud computing.',
  // TODO: drop your PDF into /public and set the path, e.g. '/Ruchira-Dhumal-Resume.pdf'
  resumeUrl: '',
  // TODO: add your email address
  email: '',
  // TODO: add your city / country
  location: '',
  // TODO: add your profile URLs
  socials: [
    { id: 'github', label: 'GitHub', href: '' },
    { id: 'linkedin', label: 'LinkedIn', href: '' },
  ],
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const interests = [
  'Web Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
]

export const stats = [
  { value: 'MCA', label: 'Postgraduate degree' },
  { value: '13', label: 'Technologies in my toolkit' },
  { value: '3', label: 'Projects in this showcase' },
]

export const skills = [
  { name: 'HTML', group: 'Frontend', icon: 'html', note: 'Semantic, accessible markup' },
  { name: 'CSS', group: 'Frontend', icon: 'css', note: 'Responsive layouts & motion' },
  { name: 'JavaScript', group: 'Languages', icon: 'js', note: 'Modern ES features' },
  { name: 'React.js', group: 'Frontend', icon: 'react', note: 'Component-driven interfaces' },
  { name: 'Node.js', group: 'Backend', icon: 'node', note: 'Server-side JavaScript' },
  { name: 'Express.js', group: 'Backend', icon: 'express', note: 'REST APIs & middleware' },
  { name: 'MongoDB', group: 'Data & Cloud', icon: 'mongo', note: 'Document data modelling' },
  { name: 'Python', group: 'Languages', icon: 'python', note: 'Scripting & ML experiments' },
  { name: 'Java', group: 'Languages', icon: 'java', note: 'OOP foundations' },
  { name: 'PHP', group: 'Backend', icon: 'php', note: 'Dynamic server pages' },
  { name: 'MySQL', group: 'Data & Cloud', icon: 'mysql', note: 'Relational schemas & queries' },
  { name: 'Git & GitHub', group: 'Tooling', icon: 'git', note: 'Version control workflow' },
  { name: 'AWS Cloud', group: 'Data & Cloud', icon: 'cloud', note: 'Cloud fundamentals' },
]

export const skillGroups = ['All', 'Frontend', 'Backend', 'Languages', 'Data & Cloud', 'Tooling']

export const projects = [
  {
    id: 'blueattend',
    title: 'BlueAttend',
    subtitle: 'Bluetooth-Based Smart College Attendance System',
    description:
      'A smart attendance platform that uses Bluetooth proximity to recognise students in a classroom, automating roll calls and reducing proxy attendance.',
    detail:
      'Combines a mobile-friendly app with a faculty dashboard, live session control and attendance reports — built around a Node/Express API with MongoDB storage.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bluetooth'],
    image: '/projects/blueattend.jpg',
    accent: 'purple',
    // TODO: add your live demo + repository URLs
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'sleep-care',
    title: 'Sleep Care',
    subtitle: 'Sleep Care & Wellness System',
    description:
      'A web application for tracking and improving sleep habits, turning nightly logs into clear patterns and gentle, personalised suggestions.',
    detail:
      'Includes a bedtime journal, weekly sleep visualisations and wellness tips, with a REST API and MySQL schema powering the dashboard.',
    tags: ['React.js', 'Node.js', 'MySQL', 'REST API', 'Data Viz'],
    image: '/projects/sleep-care.jpg',
    accent: 'blue',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'ai-feedback',
    title: 'AI Restaurant Feedback',
    subtitle: 'Intelligent Feedback & Recommendation Platform',
    description:
      'An intelligent restaurant feedback system that collects diner reviews, understands sentiment and highlights what guests love most.',
    detail:
      'Reviews flow through a Python service that classifies sentiment and clusters feedback themes, feeding a React dashboard for restaurant owners.',
    tags: ['Python', 'Machine Learning', 'React.js', 'MongoDB', 'NLP'],
    image: '/projects/ai-feedback.jpg',
    accent: 'cyan',
    liveUrl: '',
    githubUrl: '',
  },
]

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    field: 'Computer Applications',
    status: 'Ongoing',
    period: '20XX — 20XX',
    institution: '',
    description:
      'Deepening my foundations in software engineering, database systems and modern application development while building full stack projects with a focus on AI and cloud.',
    highlights: ['Web Development', 'Artificial Intelligence', 'Machine Learning', 'Cloud Computing'],
    placeholder: false,
  },
  {
    degree: "Bachelor's Degree",
    field: 'Add your degree and specialisation',
    status: '',
    period: '20XX — 20XX',
    institution: '',
    description: 'Add a short summary of your undergraduate journey and the highlights you want to show here.',
    highlights: [],
    placeholder: true,
  },
  {
    degree: 'Higher Secondary',
    field: 'Add your school and stream',
    status: '',
    period: '20XX — 20XX',
    institution: '',
    description: 'Add your pre-university details to complete the timeline.',
    highlights: [],
    placeholder: true,
  },
]

// TODO: replace these placeholders with your real certificates and achievements
export const certifications = [
  {
    kind: 'Certification',
    title: 'Certification Name',
    issuer: '',
    year: '',
    placeholder: true,
  },
  {
    kind: 'Achievement',
    title: 'Achievement Title',
    issuer: '',
    year: '',
    placeholder: true,
  },
  {
    kind: 'Workshop',
    title: 'Workshop or Event',
    issuer: '',
    year: '',
    placeholder: true,
  },
]
