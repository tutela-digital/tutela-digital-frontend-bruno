import { createBrowserRouter, Outlet, RouteObject } from 'react-router-dom';
import Home from '../../features/Home';
import Login from '../../features/Login';
import ValidaArquivos from '../../features/ValidaArquivos';
import Layout from '../../shared/layout/Layout';
import { PublicLayout } from '@/shared/layout/PublicLayout';
import { Paths } from '../paths';
import { ProtectedRoute } from './ProtectedRoute';
import GlobalContext from '@/contexts/GlobalContext';
import { GestaoUsuario } from '@/features/GestaoUsuario';

const createProtectedRoute = (
  element: React.ReactElement
): React.ReactElement => <ProtectedRoute>{element}</ProtectedRoute>;

const publicRoutes: RouteObject[] = [
  {
    element: <PublicLayout />,
    children: [
      { index: true, element: <Login /> },
      { path: Paths.LOGIN, element: <Login /> },
      { path: Paths.FILES_VALIDATION, element: <ValidaArquivos /> },
      { path: Paths.USER_MANAGEMENT, element: <GestaoUsuario /> },
    ],
  },
];

const protectedRoutes: RouteObject[] = [
  {
    path: Paths.PREFFIX,
    element: createProtectedRoute(<Layout />),
    children: [
      {
        index: true,
        path: Paths.HOME,
        element: createProtectedRoute(<Home />),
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
