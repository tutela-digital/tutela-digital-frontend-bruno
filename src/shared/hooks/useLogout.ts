import { useNavigate } from 'react-router-dom';

import { useDecodedToken } from '@/features/Login/hooks/useDecodedToken';
import useAuth from '@/features/Register/hooks/useAuth';
import { Paths } from '@/infra/paths';

export const useLogout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    useAuth.getState().logout();
    useDecodedToken.getState().clearDecodedToken();
    navigate(Paths.LOGIN);
  };

  return handleLogout;
};
