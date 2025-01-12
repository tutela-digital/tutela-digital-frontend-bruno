import useSendCode from '@/features/Cadastro/hooks/useSendCode';
import Button from './Button';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useEffect } from 'react';
import useValidateMFACode from '@/features/Cadastro/hooks/useValidateMFACode';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { useNavigate } from 'react-router-dom';
import { Paths } from '@/infra/paths';

const formSchema = z.object({
  code: z.string().length(6),
});

const ModalMFA = NiceModal.create(({ token }: { token: string }) => {
  const modal = useModal();

  const { mutate, isPending: isSendingCode } = useSendCode(token);
  useEffect(() => {
    mutate('SMS');
  }, [token]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
  });

  const navigate = useNavigate();
  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    token,
    (error: string) => {
      form.setError('code', {
        type: 'manual',
        message: error,
      });
    },
    () => {
      navigate(Paths.HOME);
      modal.hide();
    }
  );

  function onSubmit(values: z.infer<typeof formSchema>) {
    validateMFACode(values.code);
  }

  if (!modal.visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={modal.hide}
      ></div>
      <div className="bg-white p-6 rounded-lg shadow-lg z-10 max-w-96">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <h2 className="text-2xl font-bold mb-4 text-center">
              Confirme seu celular
            </h2>
            <p className="mb-4 text-center text-md">
              Enviamos um código de 6 dígitos via SMS para o número{' '}
              <span className="text-blue-600 font-bold"> (XX) 9 XXXX-XXXX</span>
            </p>
            <div className="flex flex-col items-center justify-center">
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <InputOTP maxLength={6} {...field}>
                        <InputOTPGroup>
                          <InputOTPSlot index={0} />
                          <InputOTPSlot index={1} />
                          <InputOTPSlot index={2} />
                          <InputOTPSlot index={3} />
                          <InputOTPSlot index={4} />
                          <InputOTPSlot index={5} />
                        </InputOTPGroup>
                      </InputOTP>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button
              disabled={isSendingCode}
              type="button"
              title={isSendingCode ? 'Enviando...' : 'Enviar código por e-mail'}
              className="text-center w-auto block mx-auto mt-4 py-1 bg-white text-primary border-primary border-2"
              onClick={() => mutate('EMAIL')}
            />
            <Button
              disabled={isPending}
              type="submit"
              title={
                isPending ? 'Validando código...' : 'Validar código de ativação'
              }
              className="text-center w-auto block mx-auto mt-4 py-1 border-primary border-2"
            />
          </form>
        </Form>
      </div>
    </div>
  );
});

export const showModalMFA = (props: { token: string }) => {
  NiceModal.show(ModalMFA, props);
};

export default ModalMFA;
