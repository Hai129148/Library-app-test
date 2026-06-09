import { useMemo, useState } from 'react';
import './App.css';
import { AppProviders } from './providers/AppProviders';
import { featureRoutes } from './routes/featureRegistry';
import { AppShell } from '../shared/components/AppShell';
import { AppRoutes, type AppRoute } from '../shared/constants/routes';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(AppRoutes.Login);

  const activeFeature = useMemo(
    () =>
      featureRoutes.find((featureRoute) => featureRoute.path === activeRoute) ??
      featureRoutes[0],
    [activeRoute],
  );

  return (
    <AppProviders>
      <AppShell
        activeRoute={activeRoute}
        navigationItems={featureRoutes.map((featureRoute) => ({
          label: featureRoute.label,
          route: featureRoute.path,
        }))}
        onNavigate={setActiveRoute}
      >
        {activeFeature.element}
      </AppShell>
    </AppProviders>
  );
}
