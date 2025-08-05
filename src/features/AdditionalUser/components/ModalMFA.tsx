import { Controller } from 'react-hook-form';

import NiceModal from '@ebay/nice-modal-react';
import { OTPInput } from 'input-otp';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';

import { useMfa } from '../hooks/useMfa';

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button
      type="submit"
      label={isPending ? 'Validando código...' : 'Validar código de ativação'}
      disabled={isPending}
      className="primary-button h-12 w-80"
    />
  );
}

const ModalMFA = NiceModal.create(({ base64 }: { base64: string }) => {
  const { form, onSubmit, isPending, phone_mask, modal } = useMfa(base64);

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
          <span className="text-primary font-bold">{phone_mask}</span>
        </p>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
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
            <SubmitButton isPending={isPending} />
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
