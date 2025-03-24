import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';
import useAuth from './useAuth';

function useValidateMFACode(
  token: string,
  setError?: (error: string) => void,
  onSuccess?: () => void
) {
  const setToken = useAuth(state => state.setToken);
  return useMutation({
    mutationFn: async (code: string) => {
      const res = await userApi.get<{ token: string }>('/users/secret-code', {
        params: {
          code,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    },
    onError: () => {
      setError?.('Código de confirmação inválido');
    },
    onSuccess(data) {
      setToken(data.token!);
      onSuccess?.();
    },
  });
}

export default useValidateMFACode;
