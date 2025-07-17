import { Navigate, useLocation } from 'react-router-dom';

import useAuth from '@/features/Register/hooks/useAuth';
import useInactivity from '@/shared/hooks/useInactivity';
import { useLogout } from '@/shared/hooks/useLogout';

import { Paths } from '../paths';

// Constante para o tempo de inatividade (em minutos)
const INACTIVITY_TIMEOUT_MINUTES = 5;

interface ProtectedRouteProps {
  children: React.ReactElement;
}

/**
 * Componente de rota protegida que verifica a autenticação do usuário
 * e gerencia o timeout por inatividade
 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const token = useAuth(state => state.token);
  const location = useLocation();
  const handleLogout = useLogout();

  // Configura o monitor de inatividade
  useInactivity({
    timeout: 1000 * 60 * INACTIVITY_TIMEOUT_MINUTES,
    onLogout: handleLogout,
  });

  // Redireciona para login se não houver token
  if (!token) {
    return <Navigate to={Paths.LOGIN} state={{ from: location }} replace />;
  }

  return children;
}
