import { createBrowserRouter, Outlet } from 'react-router-dom';
import Home from '../../features/Home';
import Login from '../../features/Login';
import ValidaArquivos from '../../features/ValidaArquivos';
import Layout from '../../shared/layout/Layout';
import { Paths } from '../paths';
import { ProtectedRoute } from './ProtectedRoute';
import GlobalContext from '@/contexts/GlobalContext';

// eslint-disable-next-line react-refresh/only-export-components
export default createBrowserRouter([
  {
    path: '/',
    element: (
      <GlobalContext>
        <Outlet />
      </GlobalContext>
    ),
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: Paths.LOGIN,
        element: <Login />,
      },
      {
        path: Paths.FILES_VALIDATION,
        element: <ValidaArquivos />,
      },
      {
        path: Paths.PREFFIX,
        element: (
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        ),
        children: [
          {
            index: true,
            path: Paths.HOME,
            element: (
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            ),
          },
        ],
      },
    ],
  },
]);
