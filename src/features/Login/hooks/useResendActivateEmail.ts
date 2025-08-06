/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation } from '@tanstack/react-query';

import useAuth from '@/features/Register/hooks/useAuth';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

interface UseResendActivateEmailProps {
  onSuccess?: () => void;
  onError?: () => void;
}

/**
 * Hook para reenviar o link de ativação de conta para o email do usuário
 */

// Função pura para requisição de reenvio
async function resendActivateEmailRequest(
  userId: string | undefined,
  token: string | undefined
) {
  if (!userId) {
    throw new Error('ID do usuário não encontrado');
  }
  const res = await userApi.post(
    `/users/${userId}/activate/resend`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
}

// Função pura para sucesso
function handleSuccess(toast: any, onSuccess?: () => void) {
  toast({
    title: 'Email enviado',
    description: 'O link de ativação foi reenviado para seu email.',
    variant: 'success',
  });
  onSuccess?.();
}

// Função pura para erro
function handleError(toast: any, error: unknown, onError?: () => void) {
  console.error('Erro ao reenviar link de ativação:', error);
  toast({
    title: 'Erro ao enviar email',
    description:
      'Não foi possível reenviar o link de ativação. Tente novamente.',
    variant: 'destructive',
  });
  onError?.();
}

export function useResendActivateEmail({
  onSuccess,
  onError,
}: UseResendActivateEmailProps = {}) {
  const { toast } = useToast();
  const userId = useAuth(state => state.user_id);
  const token = useAuth(state => state.token);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: () => resendActivateEmailRequest(userId, token),
    onSuccess: () => handleSuccess(toast, onSuccess),
    onError: error => handleError(toast, error, onError),
  });

  return {
    resendActivateEmail: mutateAsync,
    isPending,
  };
}
