import { useMemo } from 'react';
import { useGraphQLQuery } from '../graphql/client';
import { RESUME_QUERY } from '../graphql/operations';
import type { ResumeState } from '../data/types';
import { Button, Card, PageHeader } from '../components/ui';

type ResumeResponse = { resume: ResumeState };

export function PreviewPage() {
  const { data } = useGraphQLQuery<ResumeResponse>(RESUME_QUERY);
  const resume = data?.resume;

  const contactLinks = useMemo(
    () => [
      ['Email', `mailto:${resume?.profile.email}`],
      ['Website', resume?.profile.website],
      ['LinkedIn', resume?.profile.linkedin],
      ['GitHub', resume?.profile.github],
    ].filter(([, href]) => Boolean(href)) as Array<[string, string]>,
    [resume],
  );

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Output"
        title="Preview"
        description="Clean resume view rendered from the live GraphQL store."
        actions={<Button variant="secondary" onClick={() => window.print()}>Print / PDF</Button>}
      />

      <Card className="resume-page">
        <div className="resume-header">
          <div>
            <p className="eyebrow">{resume?.profile.location}</p>
            <h2>{resume?.profile.name}</h2>
            <p className="resume-title">{resume?.profile.title}</p>
          </div>

          <div className="resume-contacts">
            {contactLinks.map(([label, href]) => (
              <a key={label} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>

        <section className="resume-section">
          <h3>Summary</h3>
          <p>{resume?.profile.summary}</p>
          <div className="chips">
            {resume?.profile.highlights.map((item) => (
              <span className="chip" key={item}>{item}</span>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h3>Experience</h3>
          <div className="resume-timeline">
            {resume?.experiences.map((item) => (
              <article key={item.id} className="resume-item">
                <div className="panel-head">
                  <div>
                    <strong>{item.role}</strong>
                    <p className="muted">{item.company} · {item.location}</p>
                  </div>
                  <span className="badge">{item.period}</span>
                </div>
                <p>{item.summary}</p>
                <ul className="bullet-list">
                  {item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="resume-columns">
          <section className="resume-section">
            <h3>Projects</h3>
            <div className="stack-list stack-list--compact">
              {resume?.projects.map((item) => (
                <article className="list-card" key={item.id}>
                  <strong>{item.name}</strong>
                  <p className="muted">{item.impact}</p>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="resume-section">
            <h3>Skills</h3>
            <div className="stack-list stack-list--compact">
              {resume?.skillGroups.map((group) => (
                <article className="list-card" key={group.id}>
                  <strong>{group.title}</strong>
                  <div className="chips">
                    {group.items.map((item) => <span className="chip" key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>

            <h3 style={{ marginTop: '1.5rem' }}>Certifications</h3>
            <div className="stack-list stack-list--compact">
              {resume?.certifications.map((item) => (
                <article className="list-card" key={item.id}>
                  <strong>{item.name}</strong>
                  <p className="muted">{item.issuer} · {item.period}</p>
                  <p>{item.note}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </Card>
    </div>
  );
}
