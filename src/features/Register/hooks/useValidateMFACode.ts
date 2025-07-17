import { useMutation } from '@tanstack/react-query';

import userApi from '@/services/userApi';

import useAuth from './useAuth';

function useValidateMFACode(
  token: string,
  setError?: (error: string) => void,
  onSuccess?: (token: string) => void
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

      // Garantir que o token está presente na resposta
      if (!res.data.token) {
        throw new Error('Token não encontrado na resposta');
      }

      return res.data;
    },
    onError: () => {
      setError?.('Código de confirmação inválido');
    },
    onSuccess(data) {
      // console.log('Token recebido da API:', data.token);
      setToken(data.token!);
      onSuccess?.(data.token!);
    },
  });
}

export default useValidateMFACode;
