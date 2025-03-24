import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';
import { useToast } from '@/shared/hooks/use-toast';

function useSendCodeWithoutToken() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ sendType, id }: { sendType: 'SMS'; id: string }) => {
      const { data } = await userApi.post(
        `/users/${id}/secret-code-additional-user`,
        { sendType },
        {
          params: { sendType },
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

export default useSendCodeWithoutToken;
