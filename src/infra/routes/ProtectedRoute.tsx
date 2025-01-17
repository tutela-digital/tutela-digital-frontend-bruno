import { Navigate, useLocation } from 'react-router-dom';
import { Paths } from '../paths';
import useAuth from '@/features/Cadastro/hooks/useAuth';

export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const token = useAuth(state => state.token);

  const location = useLocation();

  if (token === null || token === undefined) {
    return <Navigate to={Paths.LOGIN} state={{ from: location }} replace />;
  } else {
    return children;
  }
}
