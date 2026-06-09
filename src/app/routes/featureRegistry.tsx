import type { ReactNode } from 'react';
import { AuthOverview } from '../../features/auth';
import { BorrowFlowOverview } from '../../features/borrow-flow';
import { CatalogOverview } from '../../features/catalog';
import { LibrarianApprovalOverview } from '../../features/librarian-approval';
import { RegistrationOverview } from '../../features/registration';
import { ReturnsOverview } from '../../features/returns';
import { AppRoutes, type AppRoute } from '../../shared/constants/routes';

export interface FeatureRoute {
  label: string;
  path: AppRoute;
  element: ReactNode;
}

export const featureRoutes: FeatureRoute[] = [
  {
    label: 'Authentication',
    path: AppRoutes.Login,
    element: <AuthOverview />,
  },
  {
    label: 'Registration',
    path: AppRoutes.Register,
    element: <RegistrationOverview />,
  },
  {
    label: 'Catalog',
    path: AppRoutes.Catalog,
    element: <CatalogOverview />,
  },
  {
    label: 'Borrow Flow',
    path: AppRoutes.BorrowRequests,
    element: <BorrowFlowOverview />,
  },
  {
    label: 'Librarian',
    path: AppRoutes.LibrarianDashboard,
    element: <LibrarianApprovalOverview />,
  },
  {
    label: 'Returns',
    path: AppRoutes.Returns,
    element: <ReturnsOverview />,
  },
];
