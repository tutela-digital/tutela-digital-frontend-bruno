import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputMask } from 'primereact/inputmask';
import { classNames } from 'primereact/utils';
import { useEffect, useState } from 'react';
import { showModalTerms } from './ModalTerms';

const representativeSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.string().min(1, 'E-mail é obrigatório').email('E-mail inválido'),
  phone: z.string().min(1, 'Celular é obrigatório'),
});

const ModalRepresentative = NiceModal.create<{ user?: any }>(props => {
  const modal = useModal();
  const isEditing = !!props.user;
  console.log('Modal state:', { isEditing, user: props.user });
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
        email: props.user.email,
        phone: props.user.phone,
      });
    }
  }, [props.user, form]);

  useEffect(() => {
    if (!modal.visible) {
      form.reset({
        name: '',
        email: '',
        phone: '',
      });
      setTermsAccepted(false);
    }
  }, [modal.visible, form]);

  const getFormErrorClass = (fieldName: string) => {
    return classNames({
      'p-invalid':
        form.formState.errors[fieldName as keyof typeof form.formState.errors],
    });
  };

  const handleSubmit = (data: z.infer<typeof representativeSchema>) => {
    console.log(isEditing ? 'Updating user:' : 'Creating user:', data);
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
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={modal.hide}
      ></div>
      <div className="relative min-h-72 bg-white rounded w-1/2 max-w-4xl shadow-xl p-4">
        <h1 className="text-xl mb-4">
          {isEditing ? 'Editar preposto' : 'Convidar preposto'}
        </h1>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-slate-600 font-bold text-base"
            >
              Nome
            </label>
            <InputText
              id="name"
              placeholder="Nome completo"
              className={classNames('w-full', getFormErrorClass('name'))}
              {...form.register('name')}
            />
            {form.formState.errors.name && (
              <small className="text-red-500">
                {form.formState.errors.name.message}
              </small>
            )}
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="email"
                className="text-slate-600 font-bold text-base"
              >
                E-mail
              </label>
              <InputText
                id="email"
                placeholder="exemplo@email.com"
                className={classNames('w-full', getFormErrorClass('email'))}
                {...form.register('email')}
              />
              {form.formState.errors.email && (
                <small className="text-red-500">
                  {form.formState.errors.email.message}
                </small>
              )}
            </div>

            <div className="flex flex-col gap-2 w-full">
              <label
                htmlFor="phone"
                className="text-slate-600 font-bold text-base"
              >
                Celular (WhatsApp)
              </label>
              <InputMask
                id="phone"
                mask="(99) 9 9999-9999"
                placeholder="(99) 9 9999-9999"
                className={classNames('w-full', getFormErrorClass('phone'))}
                {...form.register('phone')}
              />
              {form.formState.errors.phone && (
                <small className="text-red-500">
                  {form.formState.errors.phone.message}
                </small>
              )}
            </div>
          </div>

          {!isEditing && (
            <div className="flex flex-col justify-center items-center gap-2">
              <Button
                type="button"
                label="Ler e aceitar os termos"
                onClick={handleShowTerms}
                className="secondary-button"
                outlined
                size="small"
              />
              {termsAccepted && (
                <span className="text-green-600 text-sm">Termos aceitos ✓</span>
              )}
            </div>
          )}

          <div className="flex justify-end gap-2 mt-4">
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
              disabled={!isEditing && !termsAccepted}
            />
          </div>
        </form>
      </div>
    </div>
  );
});

export const showModalRepresentative = (user?: any) =>
  NiceModal.show(ModalRepresentative, { user });

export default ModalRepresentative;
