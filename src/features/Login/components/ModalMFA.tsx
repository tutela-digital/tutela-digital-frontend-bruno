// import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputOtp } from 'primereact/inputotp';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import useSendCode from '@/features/Register/hooks/useSendCode';
import useValidateMFACode from '@/features/Register/hooks/useValidateMFACode';
import { Paths } from '@/infra/paths';
import { useDecodedToken } from '../hooks/useDecodedToken';
import useAuth from '@/features/Register/hooks/useAuth';
import { DecodedToken } from '../hooks/useUserStatus';
import { jwtDecode } from 'jwt-decode';
import { toast } from '@/shared/hooks/use-toast';
import { useLogout } from '@/shared/hooks/useLogout';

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

  const userData = useAuth();

  const { mutate, isPending: isSendingCode } = useSendCode(token);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
    mode: 'onBlur',
  });

  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    token,
    (error: string) => {
      form.setError('code', {
        type: 'manual',
        message: error,
      });
    },
    () => {
      const decodedToken = jwtDecode<DecodedToken>(userData.token!);
      const isAuthorized =
        decodedToken.groups.includes('MASTER') ||
        decodedToken.groups.includes('ADDITIONAL');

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
                <InputOtp
                  {...field}
                  length={6}
                  integerOnly
                  value={field.value}
                  onChange={e => field.onChange(e.value)}
                />
                {fieldState.error && (
                  <small className="p-error">{fieldState.error.message}</small>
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
