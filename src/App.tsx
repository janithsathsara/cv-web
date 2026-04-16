type Stat = {
  value: string;
  label: string;
};

type SkillGroup = {
  title: string;
  items: string[];
};

type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
};

type ProjectItem = {
  name: string;
  summary: string;
  impact: string;
  stack: string[];
};

type EducationItem = {
  title: string;
  institution: string;
  period: string;
  note: string;
};

type ContactItem = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

const stats: Stat[] = [
  { value: '5+', label: 'Years in UI' },
  { value: '12', label: 'Products shipped' },
  { value: '99%', label: 'Accessibility focus' },
];

const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['React 19', 'TypeScript', 'Vite', 'HTML', 'CSS'],
  },
  {
    title: 'Product',
    items: ['Design systems', 'Accessibility', 'Performance', 'Responsive UI'],
  },
  {
    title: 'Collaboration',
    items: ['Stakeholder alignment', 'Design handoff', 'Code reviews', 'Mentoring'],
  },
];

const experience: ExperienceItem[] = [
  {
    role: 'Senior Frontend Developer',
    company: 'Northstar Studio',
    location: 'Remote',
    period: '2022 — Present',
    summary:
      'Lead interface work for product and marketing experiences, with a focus on clarity, consistency, and fast delivery.',
    achievements: [
      'Built a reusable component system for multiple client brands.',
      'Improved accessibility across key journeys and forms.',
      'Reduced page weight by replacing heavy dependencies with lean UI patterns.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Atlas Commerce',
    location: 'Hybrid',
    period: '2019 — 2022',
    summary:
      'Shipped customer-facing checkout and dashboard features in close partnership with design and backend teams.',
    achievements: [
      'Translated complex product requirements into simple workflows.',
      'Introduced component patterns that improved consistency across teams.',
      'Kept releases predictable with lightweight documentation and tests.',
    ],
  },
  {
    role: 'UI Developer',
    company: 'Bright Pixel',
    location: 'On-site',
    period: '2017 — 2019',
    summary:
      'Worked on branded websites, campaign pages, and interactive UI elements for small business clients.',
    achievements: [
      'Delivered responsive layouts that worked well across devices.',
      'Collaborated with designers to preserve visual intent in implementation.',
      'Learned to balance speed, polish, and maintainability.',
    ],
  },
];

const projects: ProjectItem[] = [
  {
    name: 'Design System',
    summary:
      'A shared UI kit with tokens, form controls, layout primitives, and accessible interactions for product teams.',
    impact: 'Helped teams ship faster with less design drift.',
    stack: ['React', 'Tokens', 'Accessibility'],
  },
  {
    name: 'Client Portal',
    summary:
      'A secure dashboard for managing documents, status updates, and support requests in one place.',
    impact: 'Simplified a multi-step workflow into a calmer experience.',
    stack: ['React', 'TypeScript', 'APIs'],
  },
  {
    name: 'Portfolio Site',
    summary:
      'A responsive personal site focused on readable content, fast loads, and a clean content hierarchy.',
    impact: 'Presented work clearly without visual noise.',
    stack: ['Vite', 'CSS', 'Performance'],
  },
];

const education: EducationItem[] = [
  {
    title: 'BSc Computer Science',
    institution: 'Example University',
    period: '2013 — 2017',
    note: 'Core study in software engineering, web systems, and interaction design.',
  },
  {
    title: 'Continuous Learning',
    institution: 'Workshops and self-study',
    period: 'Ongoing',
    note: 'Accessibility, product design, frontend architecture, and performance tuning.',
  },
];

const certifications = [
  'WCAG / Accessibility Foundations',
  'Frontend Performance Basics',
  'Agile Product Delivery',
];

const contacts: ContactItem[] = [
  {
    label: 'Email',
    value: 'you@example.com',
    href: 'mailto:you@example.com',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/yourname',
    href: 'https://linkedin.com/in/yourname',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/yourname',
    href: 'https://github.com/yourname',
    external: true,
  },
  {
    label: 'Location',
    value: 'Your City, Country',
    href: '#summary',
  },
];

function SectionHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-header">
      <p className="section-header__eyebrow">{eyebrow}</p>
      <div>
        <h2>{title}</h2>
        {description ? <p className="section-header__description">{description}</p> : null}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="page">
      <div className="page__glow" aria-hidden="true" />

      <div className="container">
        <header className="hero">
          <div className="hero__copy">
            <p className="eyebrow">CV / Résumé</p>
            <h1>Your Name</h1>
            <p className="headline">Frontend Developer</p>
            <p className="summary">
              Frontend developer focused on accessible interfaces, clear content hierarchy, and fast,
              maintainable web experiences. Comfortable working from product ideas to polished delivery.
            </p>

            <div className="hero__chips" aria-label="Core strengths">
              {['React 19', 'TypeScript', 'Accessibility', 'Design systems'].map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>

            <div className="hero__actions">
              <a className="button button--primary" href="mailto:you@example.com">
                Email me
              </a>
              <a className="button button--secondary" href="#experience">
                View experience
              </a>
            </div>
          </div>

          <aside className="hero__aside card card--soft">
            <div className="avatar" aria-hidden="true">
              YN
            </div>

            <div className="hero__identity">
              <p className="hero__name">Your Name</p>
              <p className="hero__role">Frontend Developer</p>
            </div>

            <dl className="stats" aria-label="Highlights">
              {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="meta-list">
              <li>Remote / Hybrid</li>
              <li>Open to opportunities</li>
              <li>Based in Your City</li>
            </ul>
          </aside>
        </header>

        <main className="layout">
          <div className="primary">
            <section className="card" id="summary">
              <SectionHeader
                eyebrow="About"
                title="Summary"
                description="Short, clear introduction to who you are and what you bring."
              />

              <p className="body-copy">
                I build web interfaces that are easy to understand, pleasant to use, and simple to maintain.
                My work usually sits at the intersection of product thinking, visual detail, and frontend
                engineering.
              </p>
            </section>

            <section className="card" id="experience">
              <SectionHeader
                eyebrow="Career"
                title="Experience"
                description="Replace the placeholder roles with your actual work history."
              />

              <div className="timeline">
                {experience.map((item) => (
                  <article className="timeline__item" key={`${item.company}-${item.period}`}>
                    <div className="timeline__header">
                      <div>
                        <h3>{item.role}</h3>
                        <p className="muted">
                          {item.company} · {item.location}
                        </p>
                      </div>
                      <p className="timeline__period">{item.period}</p>
                    </div>

                    <p className="body-copy">{item.summary}</p>

                    <ul className="bullet-list">
                      {item.achievements.map((achievement) => (
                        <li key={achievement}>{achievement}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="card" id="projects">
              <SectionHeader
                eyebrow="Selected work"
                title="Projects"
                description="Keep three to four strong examples that show range and impact."
              />

              <div className="project-grid">
                {projects.map((project) => (
                  <article className="project-card" key={project.name}>
                    <div className="project-card__top">
                      <h3>{project.name}</h3>
                      <p className="project-card__impact">{project.impact}</p>
                    </div>

                    <p className="body-copy">{project.summary}</p>

                    <div className="tag-list" aria-label={`${project.name} technologies`}>
                      {project.stack.map((item) => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="card" id="education">
              <SectionHeader
                eyebrow="Learning"
                title="Education"
                description="A short section for academic background and continued learning."
              />

              <div className="education-grid">
                {education.map((item) => (
                  <article className="education-card" key={`${item.title}-${item.period}`}>
                    <h3>{item.title}</h3>
                    <p className="muted">{item.institution}</p>
                    <p className="timeline__period">{item.period}</p>
                    <p className="body-copy">{item.note}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="secondary">
            <section className="card" id="skills">
              <SectionHeader
                eyebrow="Toolkit"
                title="Skills"
                description="Organize skills by category to keep things readable."
              />

              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.title}>
                    <h3>{group.title}</h3>
                    <div className="tag-list">
                      {group.items.map((item) => (
                        <span className="tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="card" id="certifications">
              <SectionHeader
                eyebrow="Credentials"
                title="Certifications"
                description="Optional, but useful if they support the role you want."
              />

              <ul className="compact-list">
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="card" id="contact">
              <SectionHeader
                eyebrow="Reach me"
                title="Contact"
                description="Make it easy for people to get in touch."
              />

              <ul className="contact-list">
                {contacts.map((item) => (
                  <li key={item.label}>
                    <span className="contact-list__label">{item.label}</span>
                    {item.external ? (
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.value}
                      </a>
                    ) : (
                      <a href={item.href}>{item.value}</a>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </main>

        <footer className="footer">
          <p>Built with React 19 + Vite. Replace the placeholder content in <code>src/App.tsx</code>.</p>
        </footer>
      </div>
    </div>
  );
}
