import { useNavigate } from 'react-router-dom';
import { Paths } from '@/infra/paths';
import useAuth from '@/features/Register/hooks/useAuth';
import { useDecodedToken } from '@/features/Login/hooks/useDecodedToken';

export const useLogout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    useAuth.getState().logout();
    useDecodedToken.getState().clearDecodedToken();
    navigate(Paths.LOGIN);
  };

  return handleLogout;
};
