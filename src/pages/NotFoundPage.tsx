import { Link } from 'react-router';
import { Card, PageHeader } from '../components/ui';

export function NotFoundPage() {
  return (
    <div className="page-stack">
      <PageHeader eyebrow="404" title="Page not found" description="Route missing or not yet wired." />
      <Card>
        <Link className="button button--primary" to="/dashboard">
          Back to dashboard
        </Link>
      </Card>
    </div>
  );
}
