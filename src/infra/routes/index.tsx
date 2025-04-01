import { createBrowserRouter, Outlet, RouteObject } from 'react-router-dom';
import Home from '../../features/Home';
import Login from '../../features/Login';
import ValidateFiles from '../../features/ValidateFiles';
import Layout from '../../shared/layout/Layout';
import { PublicLayout } from '@/shared/layout/PublicLayout';
import { Paths } from '../paths';
import { ProtectedRoute } from './ProtectedRoute';
import GlobalContext from '@/contexts/GlobalContext';
import { UserManagement } from '@/features/UserManagement';
import AdditionalUser from '@/features/AdditionalUser';
import Extension from '@/shared/pages/Extension';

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
      { path: Paths.EXTENSION_STATUS, element: <Extension /> },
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
