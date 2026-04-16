import type {
  Certification,
  Experience,
  Project,
  ResumeState,
  SkillGroup,
  Profile,
} from './types';

const profile: Profile = {
  id: 'profile',
  name: 'Your Name',
  title: 'Frontend Developer',
  location: 'Your City, Country',
  email: 'you@example.com',
  phone: '+1 555 0100',
  website: 'https://yourdomain.com',
  linkedin: 'https://linkedin.com/in/yourname',
  github: 'https://github.com/yourname',
  summary:
    'Frontend developer who turns complex requirements into readable, accessible, and fast web experiences.',
  highlights: [
    'React 19 and modern TypeScript',
    'Accessible UI systems',
    'Product-minded delivery',
    'Clear documentation and handoff',
  ],
};

const experiences: Experience[] = [
  {
    id: 'exp-1',
    role: 'Senior Frontend Developer',
    company: 'Northstar Studio',
    location: 'Remote',
    period: '2022 — Present',
    summary:
      'Lead customer-facing UI work for product and marketing sites, with a focus on clarity and maintainability.',
    achievements: [
      'Built shared component patterns for multiple client brands.',
      'Improved accessibility across forms and content-heavy pages.',
      'Reduced UI complexity by simplifying state flows.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Frontend Developer',
    company: 'Atlas Commerce',
    location: 'Hybrid',
    period: '2019 — 2022',
    summary:
      'Shipped checkout and dashboard experiences with design and backend teams in a fast-moving environment.',
    achievements: [
      'Translated product ideas into usable interfaces.',
      'Introduced cleaner visual hierarchy and navigation.',
      'Kept releases smooth with lean documentation.',
    ],
  },
  {
    id: 'exp-3',
    role: 'UI Developer',
    company: 'Bright Pixel',
    location: 'On-site',
    period: '2017 — 2019',
    summary:
      'Worked on branded websites, campaign pages, and interactive UI elements for small business clients.',
    achievements: [
      'Delivered responsive layouts that worked across devices.',
      'Kept designs faithful during implementation.',
      'Learned to balance speed and polish.',
    ],
  },
];

const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Design System',
    summary:
      'Shared UI kit with tokens, form controls, and layout primitives for product teams.',
    impact: 'Helped teams ship faster with less design drift.',
    stack: ['React', 'Tokens', 'Accessibility'],
    url: 'https://example.com/design-system',
  },
  {
    id: 'proj-2',
    name: 'Client Portal',
    summary:
      'Secure dashboard for documents, status updates, and support requests in one place.',
    impact: 'Simplified a multi-step workflow into a calmer experience.',
    stack: ['TypeScript', 'GraphQL', 'UX'],
    url: 'https://example.com/client-portal',
  },
  {
    id: 'proj-3',
    name: 'Portfolio Site',
    summary:
      'Responsive personal site focused on readable content, fast loads, and a clean hierarchy.',
    impact: 'Presented work clearly without visual noise.',
    stack: ['Vite', 'CSS', 'Performance'],
    url: 'https://example.com/portfolio',
  },
];

const skillGroups: SkillGroup[] = [
  {
    id: 'skill-1',
    title: 'Frontend',
    items: ['React 19', 'TypeScript', 'Vite', 'HTML', 'CSS'],
  },
  {
    id: 'skill-2',
    title: 'Product',
    items: ['Design systems', 'Accessibility', 'Performance', 'Responsive UI'],
  },
  {
    id: 'skill-3',
    title: 'Collaboration',
    items: ['Stakeholder alignment', 'Design handoff', 'Code reviews', 'Mentoring'],
  },
];

const certifications: Certification[] = [
  {
    id: 'cert-1',
    name: 'WCAG Accessibility Foundations',
    issuer: 'A11y Institute',
    period: '2024',
    note: 'Practical accessibility for modern interfaces.',
  },
  {
    id: 'cert-2',
    name: 'Frontend Performance Basics',
    issuer: 'Web Platform School',
    period: '2023',
    note: 'Performance budgeting and loading strategy.',
  },
];

export function createSeedState(): ResumeState {
  const now = new Date().toISOString();

  return {
    profile,
    experiences,
    projects,
    skillGroups,
    certifications,
    activity: [
      {
        id: 'act-1',
        kind: 'system',
        label: 'Demo data loaded',
        detail: 'Seed resume state restored.',
        at: now,
      },
    ],
    revision: 1,
    updatedAt: now,
  };
}
