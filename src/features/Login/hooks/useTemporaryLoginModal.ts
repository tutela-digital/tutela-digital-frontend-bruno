import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import { showModalRegister } from '@/features/Register/components/ModalRegister';
import useAuth from '@/features/Register/hooks/useAuth';
import useWizard from '@/features/Register/hooks/useWizard';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

import { personalDataSchema } from '../../Register/schemas';
import { showModalUserStatus } from '../components/ModalUserStatus';

import useStageRegister from './useStageRegister';

export const temporaryLoginSchema = personalDataSchema.pick({
  cpf_cnpj: true,
  birth_date: true,
});

export function useTemporaryLoginModal(
  onSuccess?: () => void,
  onClose?: () => void
) {
  const { toast } = useToast();
  const { setTemporaryLogin } = useWizard();
  const setToken = useAuth(state => state.setToken);
  const { getStage } = useStageRegister();

  const form = useForm<z.infer<typeof temporaryLoginSchema>>({
    resolver: zodResolver(temporaryLoginSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const { mutate: createTemporaryUser, isPending } = useMutation({
    mutationFn: async (data: z.infer<typeof temporaryLoginSchema>) => {
      const formattedDate = data.birth_date.split('/').reverse().join('-');
      const response = await userApi.post<{ token: string }>(
        '/users/temporary-login',
        { ...data, birth_date: formattedDate }
      );
      setToken(response.data.token);
      setTemporaryLogin(data);
      return response.data;
    },
    onSuccess: data => {
      onSuccess?.();
      const stage = getStage(data.token);
      if (stage) {
        showModalRegister({ continuation: stage });
      } else {
        showModalUserStatus({
          title: 'Cadastro Completo',
          description:
            'Seu cadastro está completo ou aguardando reunião com o cartório, tente fazer login com seu certificado digital.',
        });
      }
    },
    onError: () => {
      toast({
        title: 'Erro ao tentar logar temporariamente',
        variant: 'destructive',
      });
      onClose?.();
    },
  });

  function handleSubmit(data: z.infer<typeof temporaryLoginSchema>) {
    createTemporaryUser(data);
  }

  return {
    form,
    isPending,
    handleSubmit,
  };
}
