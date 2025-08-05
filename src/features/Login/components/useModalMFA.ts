import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { zodResolver } from '@hookform/resolvers/zod';
import { jwtDecode } from 'jwt-decode';
import { z } from 'zod';

import useSendCode from '@/features/Register/hooks/useSendCode';
import useValidateMFACode from '@/features/Register/hooks/useValidateMFACode';
import { Paths } from '@/infra/paths';
import { toast } from '@/shared/hooks/use-toast';
import { useLogout } from '@/shared/hooks/useLogout';

import { useDecodedToken } from '../hooks/useDecodedToken';
import { DecodedToken } from '../hooks/useUserStatus';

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
        const isAuthorized =
          decoded.groups.includes('MASTER') ||
          decoded.groups.includes('ADDITIONAL');
        if (isAuthorized) {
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
        toast({
          title: 'Erro de autenticação',
          description: 'Ocorreu um erro ao processar sua autenticação.',
          variant: 'destructive',
        });
        logout();
        onClose?.();
      }
    }
  );

  function handleSubmit(values: z.infer<typeof formSchema>) {
    validateMFACode(values.code);
  }

  return {
    decodedToken,
    form,
    isSendingCode,
    isPending,
    sendCode,
    handleSubmit,
  };
}
