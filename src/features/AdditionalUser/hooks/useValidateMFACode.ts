import useAuth from '@/features/Register/hooks/useAuth';
import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';

function useValidateMFACode(
  id: string,
  setError?: (error: string) => void,
  onSuccess?: () => void
) {
  const setToken = useAuth(state => state.setToken);
  return useMutation({
    mutationFn: async (code: string) => {
      const res = await userApi.get<{ token: string }>(
        `/users/${id}/secret-code-additional-user`,
        {
          params: {
            code,
          },
        }
      );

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
