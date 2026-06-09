import type { ReactNode } from 'react';
import type { AppRoute } from '../constants/routes';

interface NavigationItem {
  label: string;
  route: AppRoute;
}

interface AppShellProps {
  activeRoute: AppRoute;
  children: ReactNode;
  navigationItems: NavigationItem[];
  onNavigate: (route: AppRoute) => void;
}

export function AppShell({
  activeRoute,
  children,
  navigationItems,
  onNavigate,
}: AppShellProps) {
  return (
    <div className="app-shell">
      <aside className="app-sidebar" aria-label="Module navigation">
        <div className="app-brand">
          <span className="app-brand__mark">LMS</span>
          <span className="app-brand__name">Library App</span>
        </div>
        <nav className="app-nav">
          {navigationItems.map((item) => (
            <button
              className={
                item.route === activeRoute
                  ? 'app-nav__button app-nav__button--active'
                  : 'app-nav__button'
              }
              key={item.route}
              onClick={() => onNavigate(item.route)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>
      <main className="app-main">{children}</main>
    </div>
  );
}
