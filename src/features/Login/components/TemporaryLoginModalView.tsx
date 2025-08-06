import { Controller, UseFormReturn } from 'react-hook-form';

import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { z } from 'zod';

import { temporaryLoginSchema } from '../hooks/useTemporaryLoginModal';

interface TemporaryLoginModalViewProps {
  visible: boolean;
  onHide: () => void;
  form: UseFormReturn<z.infer<typeof temporaryLoginSchema>>;
  isPending: boolean;
  handleSubmit: (data: z.infer<typeof temporaryLoginSchema>) => void;
}

export function TemporaryLoginModalView({
  visible,
  onHide,
  form,
  isPending,
  handleSubmit,
}: TemporaryLoginModalViewProps) {
  return (
    <Dialog
      visible={visible}
      onHide={onHide}
      header="Continuar cadastro"
      className="w-full max-w-sm"
    >
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex w-full flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="cpf_cnpj" className="block font-bold text-slate-700">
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
            className="block font-bold text-slate-700"
          >
            Data nascimento
          </label>
          <Controller
            name="birth_date"
            control={form.control}
            render={({ field }) => (
              <InputMask
                id="birth_date"
                placeholder="DD/MM/AAAA"
                {...field}
                className="w-full"
                mask="99/99/9999"
              />
            )}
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
}
