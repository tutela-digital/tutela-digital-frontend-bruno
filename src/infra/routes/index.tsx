import { createBrowserRouter, Outlet, RouteObject } from 'react-router-dom';

import GlobalContext from '@/contexts/GlobalContext';
import AdditionalUser from '@/features/AdditionalUser';
import { UserManagement } from '@/features/UserManagement';
import { PublicLayout } from '@/shared/layout/PublicLayout';

import Home from '../../features/Home';
import Login from '../../features/Login';
import ValidateFiles from '../../features/ValidateFiles';
import Layout from '../../shared/layout/Layout';
import { Paths } from '../paths';

import { ProtectedRoute } from './ProtectedRoute';

const createProtectedRoute = (
  element: React.ReactElement
): React.ReactElement => <ProtectedRoute>{element}</ProtectedRoute>;

const publicRoutes: RouteObject[] = [
  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: Paths.LOGIN, element: <Login /> },
      { path: Paths.FILES_VALIDATION, element: <ValidateFiles /> },
      { path: Paths.ADDITIONAL_USER, element: <AdditionalUser /> },
    ],
  },
];

const protectedRoutes: RouteObject[] = [
  {
    path: Paths.PREFIX,
    element: createProtectedRoute(<Layout />),
    children: [
      {
        index: true,
        path: Paths.HOME,
        element: createProtectedRoute(<Home />),
      },
      {
        path: Paths.USER_MANAGEMENT,
        element: createProtectedRoute(<UserManagement />),
      },
    ],
  },
];

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <GlobalContext>
        <Outlet />
      </GlobalContext>
    ),
    children: [...publicRoutes, ...protectedRoutes],
  },
]);

export default router;
