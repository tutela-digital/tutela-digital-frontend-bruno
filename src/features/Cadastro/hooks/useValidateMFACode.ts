import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';

function useValidateMFACode(setError?: (error: string) => void) {
  return useMutation({
    mutationFn: async (code: string) => {
      return userApi.get('/users/secret-code', {
        params: {
          code,
        },
      });
    },
    onError: () => {
      setError?.('Código de confirmação inválido');
    },
  });
}

export default useValidateMFACode;
