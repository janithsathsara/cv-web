import { NavLink } from 'react-router';

const items = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'Profile' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills & Certs' },
  { to: '/preview', label: 'Preview' },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand__mark">G</div>
        <div>
          <p className="brand__name">GraphQL CV Studio</p>
          <p className="brand__meta">React 19 · HashRouter · local GraphQL</p>
        </div>
      </div>

      <nav className="nav" aria-label="Main navigation">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }: { isActive: boolean }) => `nav__item${isActive ? ' nav__item--active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__card">
        <p className="sidebar__label">Hosting</p>
        <strong>GitHub Pages</strong>
        <p>
          Static-only deploy. Hash routes keep pages working on free hosting.
        </p>
      </div>
    </aside>
  );
}
