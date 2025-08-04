import { useEffect, useState } from 'react';
import { useForm, UseFormReturn } from 'react-hook-form';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format, parse } from 'date-fns';
import { Button } from 'primereact/button';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import { z } from 'zod';

import { paymentSchema, personalDataSchema } from '@/features/Register/schemas';

import useUsers, { User } from '../hooks/useUsers';

import { showModalTerms } from './ModalTerms';

// Componente filho para campo de formulário
const FormField = ({
  label,
  id,
  children,
  error,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
  error?: string;
}) => (
  <div className="flex w-full flex-col gap-2">
    <label htmlFor={id} className="text-base font-bold text-slate-600">
      {label}
    </label>
    {children}
    {error && <small className="text-red-500">{error}</small>}
  </div>
);

function getFormError(
  form: UseFormReturn<z.infer<typeof representativeSchema>>,
  field: keyof z.infer<typeof representativeSchema>
) {
  return form.formState.errors[field]?.message;
}

const representativeSchema = z.object({
  ...personalDataSchema.pick({
    name: true,
    cpf_cnpj: true,
    phone: true,
    birth_date: true,
  }).shape,
  ...paymentSchema.pick({ email: true }).shape,
});

const ModalRepresentative = NiceModal.create<{ user?: User }>(props => {
  const modal = useModal();
  const { createUser, creatingUser } = useUsers();
  const isEditing = !!props.user;
  const [termsAccepted, setTermsAccepted] = useState(false);

  const form = useForm<z.infer<typeof representativeSchema>>({
    resolver: zodResolver(representativeSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  useEffect(() => {
    if (props.user) {
      form.reset({
        name: props.user.name,
        cpf_cnpj: props.user.cpf_cnpj,
        email: props.user.email,
        phone: props.user.phone,
        birth_date: props.user.birth_date,
      });
    }
  }, [props.user, form]);

  useEffect(() => {
    if (!modal.visible) {
      form.reset({
        name: '',
        cpf_cnpj: '',
        email: '',
        phone: '',
        birth_date: '',
      });
      setTermsAccepted(false);
    }
  }, [modal.visible, form]);

  const handleSubmit = (data: z.infer<typeof representativeSchema>) => {
    const parsedDate = parse(data.birth_date, 'dd/MM/yyyy', new Date());
    const formattedDate = format(parsedDate, 'yyyy-MM-dd');
    createUser({
      ...data,
      birth_date: formattedDate,
    });
    modal.hide();
  };

  const handleShowTerms = async () => {
    const accepted = await showModalTerms();
    if (accepted) {
      setTermsAccepted(true);
    }
  };

  if (!modal.visible) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={modal.hide}
      ></div>
      <div className="relative min-h-72 w-1/2 max-w-4xl rounded bg-white p-4 shadow-xl">
        <h1 className="mb-4 text-xl">
          {isEditing ? 'Editar preposto' : 'Convidar preposto'}
        </h1>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-4"
        >
          <FormField label="Nome" id="name" error={getFormError(form, 'name')}>
            <InputText
              id="name"
              placeholder="Nome completo"
              className={classNames('w-full', {
                'p-invalid': !!getFormError(form, 'name'),
              })}
              {...form.register('name')}
            />
          </FormField>

          <div className="flex gap-4">
            <FormField
              label="CPF/CNPJ"
              id="cpf_cnpj"
              error={getFormError(form, 'cpf_cnpj')}
            >
              <InputText
                id="cpf_cnpj"
                placeholder="000.000.000-00"
                className={classNames('w-full', {
                  'p-invalid': !!getFormError(form, 'cpf_cnpj'),
                })}
                {...form.register('cpf_cnpj')}
              />
            </FormField>

            <FormField
              label="E-mail"
              id="email"
              error={getFormError(form, 'email')}
            >
              <InputText
                id="email"
                placeholder="exemplo@email.com"
                className={classNames('w-full', {
                  'p-invalid': !!getFormError(form, 'email'),
                })}
                {...form.register('email')}
              />
            </FormField>
          </div>

          <div className="flex gap-4">
            <FormField
              label="Celular (WhatsApp)"
              id="phone"
              error={getFormError(form, 'phone')}
            >
              <InputMask
                id="phone"
                mask="(99) 9 9999-9999"
                placeholder="(99) 9 9999-9999"
                className={classNames('w-full', {
                  'p-invalid': !!getFormError(form, 'phone'),
                })}
                {...form.register('phone')}
              />
            </FormField>

            <FormField
              label="Data de Nascimento"
              id="birth_date"
              error={getFormError(form, 'birth_date')}
            >
              <InputMask
                id="birth_date"
                mask="99/99/9999"
                placeholder="DD/MM/AAAA"
                className={classNames('w-full', {
                  'p-invalid': !!getFormError(form, 'birth_date'),
                })}
                {...form.register('birth_date')}
              />
            </FormField>
          </div>

          {!isEditing && (
            <div className="flex flex-col items-center justify-center gap-2">
              <Button
                type="button"
                label="Ler e aceitar os termos"
                onClick={handleShowTerms}
                className="secondary-button"
                outlined
                size="small"
              />
              {termsAccepted && (
                <span className="text-sm text-green-600">Termos aceitos ✓</span>
              )}
            </div>
          )}

          <div className="mt-4 flex justify-end gap-2">
            <Button
              type="button"
              label="Cancelar"
              onClick={modal.hide}
              className="secondary-button"
              outlined
            />
            <Button
              type="submit"
              label={isEditing ? 'Salvar' : 'Convidar'}
              className="primary-button"
              disabled={(!isEditing && !termsAccepted) || creatingUser}
              loading={creatingUser}
            />
          </div>
        </form>
      </div>
    </div>
  );
});

export const showModalRepresentative = (user?: User) =>
  NiceModal.show(ModalRepresentative, { user });

export default ModalRepresentative;
