import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';

import { showModalRegister } from '@/features/Register/components/ModalRegister';

import { useLoginForm } from '../hooks/useLoginForm';

import { showTemporaryLoginModal } from './TemporaryLoginModal';

export function LoginForm() {
  const { email, register, handleSubmit, errors, onSubmit } = useLoginForm({
    onSuccess: data => {
      showModalRegister({ email: data.email });
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-4"
    >
      <h1 className="text-4xl font-bold">Faça seu cadastro</h1>

      <InputText
        placeholder="digite seu e-mail"
        {...register('email')}
        type="email"
        className="h-12 w-80 p-2 lowercase"
        aria-invalid={errors.email ? 'true' : 'false'}
      />

      {errors.email?.message && (
        <p className="mb-5 font-bold text-red-600" role="alert">
          {errors.email?.message}
        </p>
      )}

      <Button
        label="Criar conta"
        type="submit"
        className="primary-button w-80 p-3 px-5 hover:opacity-95 disabled:opacity-50"
        disabled={!email.length || !!errors.email?.message}
      />

      <Divider className="w-80" />

      <Button
        className="h-12 text-slate-950"
        onClick={() => showTemporaryLoginModal()}
        label="Já começou sua conta? Finalize aqui!"
        link
        type="button"
      />
    </form>
  );
}
