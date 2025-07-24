import { useForm } from 'react-hook-form';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { z } from 'zod';

import { showModalRegister } from '@/features/Register/components/ModalRegister';
import useAuth from '@/features/Register/hooks/useAuth';
import useWizard from '@/features/Register/hooks/useWizard';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

import { personalDataSchema } from '../../Register/schemas';
import useStageRegister from '../hooks/useStageRegister';

import { showModalUserStatus } from './ModalUserStatus';

const temporaryLoginSchema = personalDataSchema.pick({
  cpf_cnpj: true,
  birth_date: true,
});

const TemporaryLoginModal = NiceModal.create(() => {
  const modal = useModal();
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
      const response = await userApi.post<{
        token: string;
      }>('/users/temporary-login', data);

      setToken(response.data.token);
      setTemporaryLogin(data);
      return response.data;
    },
    onSuccess: data => {
      modal.hide();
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
    },
  });

  const onSubmit = (data: z.infer<typeof temporaryLoginSchema>) => {
    const formattedDate = data.birth_date.split('/').reverse().join('-');
    createTemporaryUser({ ...data, birth_date: formattedDate });
  };

  return (
    <Dialog
      visible={modal.visible}
      onHide={modal.hide}
      header="Continuar cadastro"
      className="w-full max-w-sm"
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="cpf_cnpj" className="block text-slate-700 font-bold">
            CPF/CNPJ
          </label>
          <InputText
            id="cpf_cnpj"
            placeholder="Somente números"
            {...form.register('cpf_cnpj')}
            className="w-full"
          />
          {form.formState.errors.cpf_cnpj && (
            <small className="p-error">
              {form.formState.errors.cpf_cnpj.message}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="birth_date"
            className="block text-slate-700 font-bold"
          >
            Data nascimento
          </label>
          <InputMask
            id="birth_date"
            placeholder="DD/MM/AAAA"
            {...form.register('birth_date')}
            className="w-full"
            mask="99/99/9999"
          />
          {form.formState.errors.birth_date && (
            <small className="p-error">
              {form.formState.errors.birth_date.message}
            </small>
          )}
        </div>

        <Button
          type="submit"
          label={isPending ? 'Aguarde...' : 'Confirmar'}
          className="primary-button"
          disabled={isPending}
        />
      </form>
    </Dialog>
  );
});
// eslint-disable-next-line react-refresh/only-export-components
export const showTemporaryLoginModal = () =>
  NiceModal.show(TemporaryLoginModal);

export default TemporaryLoginModal;
