import { Controller,useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { OTPInput } from 'input-otp';
import { jwtDecode } from 'jwt-decode';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { z } from 'zod';

import useSendCode from '@/features/Register/hooks/useSendCode';
import useValidateMFACode from '@/features/Register/hooks/useValidateMFACode';
import { Paths } from '@/infra/paths';
import { toast } from '@/shared/hooks/use-toast';
import { useLogout } from '@/shared/hooks/useLogout';

import { useDecodedToken } from '../hooks/useDecodedToken';
import { DecodedToken } from '../hooks/useUserStatus';

/**
 * Este componente precisa ser refatorado, sendo dividido em componentes menores,
 * a parte logica deve ser isolada em um hook,
 * e a parte visual em um componente separado.
 */

const formSchema = z.object({
  code: z
    .string()
    .length(6, 'O código deve ter 6 dígitos')
    .regex(/^\d+$/, 'Digite apenas números'),
});

const ModalMFA = NiceModal.create(({ token }: { token: string }) => {
  const modal = useModal();
  const navigate = useNavigate();
  const { decodedToken } = useDecodedToken();
  const logout = useLogout();

  // Usaremos diretamente o token retornado pela API após validação do código MFA
  const { setDecodedToken } = useDecodedToken();
  const { mutate, isPending: isSendingCode } = useSendCode(token);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
    mode: 'onSubmit',
  });

  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    token,
    (error: string) => {
      form.setError('code', {
        type: 'manual',
        message: error,
      });
    },
    newToken => {
      // Usar o novo token retornado pela API após validação do código MFA
      //console.log('Token recebido após validação MFA:', newToken);

      try {
        const decodedToken = jwtDecode<DecodedToken>(newToken);
        // console.log('Token decodificado:', decodedToken);

        // Atualizar o token decodificado no estado global
        setDecodedToken(decodedToken);

        const isAuthorized =
          decodedToken.groups.includes('MASTER') ||
          decodedToken.groups.includes('ADDITIONAL');

        console.log(
          'Usuário autorizado:',
          isAuthorized,
          'Grupos:',
          decodedToken.groups
        );

        if (isAuthorized) {
          navigate(Paths.HOME);
          modal.hide();
        } else {
          toast({
            title: 'Acesso negado',
            description: 'Você não tem permissão para acessar este sistema.',
            variant: 'destructive',
          });
          logout();
        }
      } catch (error) {
        console.error('Erro ao decodificar token:', error);
        toast({
          title: 'Erro de autenticação',
          description: 'Ocorreu um erro ao processar sua autenticação.',
          variant: 'destructive',
        });
        logout();
      }
    }
  );

  function onSubmit(values: z.infer<typeof formSchema>) {
    validateMFACode(values.code);
  }

  return (
    <Dialog
      visible={modal.visible}
      onHide={modal.hide}
      modal
      className="w-full max-w-md"
      header="Confirmação de segurança"
    >
      <div className="flex flex-col gap-4">
        <p className="text-center">
          Enviamos um código de 6 dígitos via SMS para o número{' '}
          <span className="text-primary font-bold">
            {decodedToken?.phone_mask}
          </span>
        </p>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col items-center gap-4"
        >
          <Controller
            name="code"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="flex flex-col gap-4 items-center w-full">
                <OTPInput
                  {...field}
                  autoFocus
                  maxLength={6}
                  containerClassName="flex gap-1" // Adicionado para layout horizontal
                  render={({ slots }) => (
                    <>
                      {slots.map((slot, idx) => (
                        <div
                          key={idx}
                          {...slot}
                          className={`flex h-12 w-12 items-center justify-center rounded border text-lg ${slot.isActive ? 'border-primary ring-1 ring-primary' : 'border-gray-300'}`}
                        >
                          {slot.char || slot.placeholderChar}
                        </div>
                      ))}
                    </>
                  )}
                  onChange={(value: string) => field.onChange(value)}
                />
                {(fieldState.isTouched || form.formState.isSubmitted) &&
                  fieldState.error && (
                    <small className="p-error">
                      {fieldState.error.message}
                    </small>
                  )}
              </div>
            )}
          />
          <div className="flex flex-col gap-4">
            <Button
              type="button"
              label={isSendingCode ? 'Enviando...' : 'Enviar código por e-mail'}
              onClick={() => mutate('EMAIL')}
              disabled={isSendingCode}
              outlined
              className="secondary-button w-80 border-2 h-12 "
            />

            <Button
              type="submit"
              label={
                isPending ? 'Validando código...' : 'Validar código de ativação'
              }
              disabled={isPending}
              className="w-80 h-12 primary-button"
            />
          </div>
        </form>
      </div>
    </Dialog>
  );
});

export const showModalMFA = (props: { token: string }) => {
  NiceModal.show(ModalMFA, props);
};
export default ModalMFA;
