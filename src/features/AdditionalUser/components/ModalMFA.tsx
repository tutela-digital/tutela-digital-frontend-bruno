import { useEffect } from 'react';
import { Controller,useForm } from 'react-hook-form';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { OTPInput } from 'input-otp';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { z } from 'zod';

import useSendCodeWithoutToken from '../hooks/useSendCodeWithoutToken';
import useValidateMFACode from '../hooks/useValidateMFACode';

interface DecodedBase64 {
  user_id: string;
  phone_mask: string;
}

const formSchema = z.object({
  code: z
    .string()
    .length(6, 'O código deve ter 6 dígitos')
    .regex(/^\d+$/, 'Digite apenas números'),
});

const ModalMFA = NiceModal.create(({ base64 }: { base64: string }) => {
  let decodedBase64: DecodedBase64;

  if (!base64) {
    console.error('Base64 string is required');
    decodedBase64 = { user_id: '', phone_mask: '' };
  } else {
    try {
      const sanitizedBase64 = base64.trim().replace(/\s/g, '');
      decodedBase64 = JSON.parse(atob(sanitizedBase64)) as DecodedBase64;
      console.log('Decoded Base64:', decodedBase64);
    } catch (error) {
      console.error('Error decoding base64:', error);
      decodedBase64 = { user_id: '', phone_mask: '' };
    }
  }

  const modal = useModal();

  const { mutate } = useSendCodeWithoutToken();

  useEffect(() => {
    const sendInitialCode = async () => {
      if (decodedBase64.user_id) {
        await mutate({ sendType: 'SMS', id: decodedBase64.user_id });
      }
    };
    sendInitialCode();
  }, [decodedBase64.user_id, mutate]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
    mode: 'onSubmit',
  });

  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    decodedBase64.user_id,
    (error: string) => {
      form.setError('code', {
        type: 'manual',
        message: error,
      });
    },
    () => {
      modal.hide();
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
            {decodedBase64.phone_mask}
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
                {(form.formState.isSubmitted || fieldState.isTouched) &&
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

// eslint-disable-next-line react-refresh/only-export-components
export const showModalMFA = (props: { base64: string }) => {
  NiceModal.show(ModalMFA, props);
};
export default ModalMFA;
