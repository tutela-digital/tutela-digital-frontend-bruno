import { useMutation } from '@tanstack/react-query';

import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

function useSendCode(token: string) {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (sendType: 'SMS' | 'EMAIL' | 'BOTH') => {
      const { data } = await userApi.post(
        '/users/secret-code',
        { sendType },
        {
          params: { sendType },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return data;
    },
    onSuccess: () => {
      toast({
        title: 'Código enviado',
        description: 'O código foi enviado com sucesso.',
        variant: 'success',
      });
    },
    onError: () => {
      toast({
        title: 'Erro ao enviar código',
        description: 'Não foi possível enviar o código. Tente novamente.',
        variant: 'destructive',
      });
    },
  });
}

export default useSendCode;
