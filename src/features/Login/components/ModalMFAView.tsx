import { Controller, UseFormReturn } from 'react-hook-form';

import { OTPInput } from 'input-otp';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { z } from 'zod';

import { formSchema } from '../hooks/useModalMFA';

interface ModalMFAViewProps {
  visible: boolean;
  onHide: () => void;
  decodedToken?: { phone_mask?: string };
  form: UseFormReturn<z.infer<typeof formSchema>>;
  isSendingCode: boolean;
  isPending: boolean;
  sendCode: (type: string) => void;
  handleSubmit: (values: z.infer<typeof formSchema>) => void;
}

export function ModalMFAView({
  visible,
  onHide,
  decodedToken,
  form,
  isSendingCode,
  isPending,
  sendCode,
  handleSubmit,
}: ModalMFAViewProps) {
  return (
    <Dialog
      visible={visible}
      onHide={onHide}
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
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col items-center gap-4"
        >
          <Controller
            name="code"
            control={form.control}
            render={({ field, fieldState }) => (
              <div className="flex w-full flex-col items-center gap-4">
                <OTPInput
                  {...field}
                  autoFocus
                  maxLength={6}
                  containerClassName="flex gap-1"
                  render={({ slots }) => (
                    <>
                      {slots.map((slot, idx) => (
                        <div
                          key={idx}
                          {...slot}
                          className={`flex h-12 w-12 items-center justify-center rounded border text-lg ${slot.isActive ? 'border-primary ring-primary ring-1' : 'border-gray-300'}`}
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
              onClick={() => sendCode('EMAIL')}
              disabled={isSendingCode}
              outlined
              className="secondary-button h-12 w-80 border-2"
            />
            <Button
              type="submit"
              label={
                isPending ? 'Validando código...' : 'Validar código de ativação'
              }
              disabled={isPending}
              className="primary-button h-12 w-80"
            />
          </div>
        </form>
      </div>
    </Dialog>
  );
}
