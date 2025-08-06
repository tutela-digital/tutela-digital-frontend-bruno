import { SubmitHandler, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { zodResolver } from '@hookform/resolvers/zod';
import { jwtDecode } from 'jwt-decode';
import { z } from 'zod';

import useSendCode from '@/features/Register/hooks/useSendCode';
import useValidateMFACode from '@/features/Register/hooks/useValidateMFACode';
import { Paths } from '@/infra/paths';
import { toast } from '@/shared/hooks/use-toast';
import { useLogout } from '@/shared/hooks/useLogout';

import { useDecodedToken } from './useDecodedToken';
import { DecodedToken } from './useUserStatus';

// Função pura para verificar autorização
function isAuthorized(decoded: DecodedToken): boolean {
  return (
    decoded.groups.includes('MASTER') || decoded.groups.includes('ADDITIONAL')
  );
}

// Função pura para tratar erro de autenticação
function handleAuthError(logout: () => void, onClose?: () => void) {
  toast({
    title: 'Erro de autenticação',
    description: 'Ocorreu um erro ao processar sua autenticação.',
    variant: 'destructive',
  });
  logout();
  onClose?.();
}

export const formSchema = z.object({
  code: z
    .string()
    .length(6, 'O código deve ter 6 dígitos')
    .regex(/^\d+$/, 'Digite apenas números'),
});

export function useModalMFA(
  token: string,
  onSuccess?: () => void,
  onClose?: () => void
) {
  const navigate = useNavigate();
  const { decodedToken, setDecodedToken } = useDecodedToken();
  const logout = useLogout();
  const { mutate: sendCode, isPending: isSendingCode } = useSendCode(token);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { code: '' },
    mode: 'onSubmit',
  });

  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    token,
    (error: string) => {
      form.setError('code', { type: 'manual', message: error });
    },
    newToken => {
      try {
        const decoded = jwtDecode<DecodedToken>(newToken);
        setDecodedToken(decoded);
        if (isAuthorized(decoded)) {
          navigate(Paths.HOME);
          onSuccess?.();
        } else {
          toast({
            title: 'Acesso negado',
            description: 'Você não tem permissão para acessar este sistema.',
            variant: 'destructive',
          });
          logout();
          onClose?.();
        }
      } catch {
        handleAuthError(logout, onClose);
      }
    }
  );

  const handleSubmit: SubmitHandler<z.infer<typeof formSchema>> = values => {
    validateMFACode(values.code);
  };

  return {
    decodedToken,
    form,
    isSendingCode,
    isPending,
    sendCode,
    handleSubmit,
  };
}
