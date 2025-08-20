import { useQuery } from '@tanstack/react-query';

import userApi from '@/services/userApi';

import useAuth from './useAuth';
import useWizard from './useWizard';

export function useTemporaryLogin() {
  const userId = useWizard(state => state.userId);
  const temporaryLogin = useWizard(state => state.temporaryLogin);
  const setToken = useAuth(state => state.setToken);

  return useQuery({
    queryKey: ['temporaryLogin', userId],
    queryFn: async () => {
      const response = await userApi.post<{ token: string }>(
        '/users/temporary-login',
        temporaryLogin,
      );
      setToken(response.data.token);
      return response.data;
    },
    enabled: !!userId && !!temporaryLogin,
  });
}