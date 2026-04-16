import { Link } from 'react-router';
import { executeGraphQL } from '../graphql/schema';
import { useGraphQLQuery } from '../graphql/client';
import { DASHBOARD_QUERY, RESET_RESUME_MUTATION } from '../graphql/operations';
import type { ActivityEntry, Profile } from '../data/types';
import { Button, Card, EmptyState, PageHeader, StatCard } from '../components/ui';

type DashboardResponse = {
  dashboard: {
    profile: Profile;
    counts: {
      experiences: number;
      projects: number;
      skillGroups: number;
      certifications: number;
      highlights: number;
    };
    recentActivity: ActivityEntry[];
    lastUpdated: string;
  };
};

const quickLinks = [
  { to: '/profile', label: 'Edit profile' },
  { to: '/experience', label: 'Update experience' },
  { to: '/projects', label: 'Manage projects' },
  { to: '/skills', label: 'Tweak skills' },
  { to: '/preview', label: 'Preview resume' },
];

export function DashboardPage() {
  const { data, loading, error } = useGraphQLQuery<DashboardResponse>(DASHBOARD_QUERY);

  const dashboard = data?.dashboard;

  async function handleReset() {
    await executeGraphQL(RESET_RESUME_MUTATION);
  }

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="GraphQL-backed CRUD workspace for your resume data."
        actions={
          <>
            <Button variant="secondary" onClick={handleReset}>
              Reset demo data
            </Button>
            <Link className="button button--primary" to="/preview">
              Open preview
            </Link>
          </>
        }
      />

      {error ? <Card className="card--danger">{error}</Card> : null}

      <div className="grid grid--stats">
        <StatCard label="Experience entries" value={dashboard?.counts.experiences ?? 0} />
        <StatCard label="Projects" value={dashboard?.counts.projects ?? 0} />
        <StatCard label="Skill groups" value={dashboard?.counts.skillGroups ?? 0} />
        <StatCard label="Certifications" value={dashboard?.counts.certifications ?? 0} />
      </div>

      <div className="grid grid--wide">
        <Card>
          <div className="panel-head">
            <div>
              <p className="eyebrow">Profile snapshot</p>
              <h2>{dashboard?.profile.name ?? 'Loading…'}</h2>
              <p className="muted">{dashboard?.profile.title}</p>
            </div>
            <BadgeRow lastUpdated={dashboard?.lastUpdated} />
          </div>

          <p className="panel-copy">{dashboard?.profile.summary}</p>

          <div className="chips">
            {dashboard?.profile.highlights.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </Card>

        <Card>
          <div className="panel-head">
            <div>
              <p className="eyebrow">Recent activity</p>
              <h2>Change log</h2>
            </div>
          </div>

          {loading ? <EmptyState title="Loading activity" /> : null}
          {!loading && !dashboard?.recentActivity.length ? (
            <EmptyState title="No activity yet" description="Edit something to create your first change." />
          ) : null}

          <div className="activity-list">
            {dashboard?.recentActivity.map((item) => (
              <article className="activity-item" key={item.id}>
                <span className="activity-item__kind">{item.kind}</span>
                <strong>{item.label}</strong>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="panel-head">
          <div>
            <p className="eyebrow">Quick actions</p>
            <h2>Jump in</h2>
          </div>
        </div>

        <div className="quick-links">
          {quickLinks.map((item) => (
            <Link className="quick-link" to={item.to} key={item.label}>
              {item.label}
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}

function BadgeRow({ lastUpdated }: { lastUpdated?: string }) {
  return (
    <div className="badge-row">
      <span className="badge">GraphQL local API</span>
      <span className="badge">Saved in localStorage</span>
      {lastUpdated ? <span className="badge">Updated {new Date(lastUpdated).toLocaleString()}</span> : null}
    </div>
  );
}
