import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { zodResolver } from '@hookform/resolvers/zod';
import { showModalRegister } from '@/features/Register/components/ModalRegister';
// import { showTemporaryLoginModal } from './TemporaryLoginModal';
import { Divider } from 'primereact/divider';

const loginSchema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email é obrigatório'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const {
    watch,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
    },
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const email = watch('email');

  const onSubmit = (data: LoginFormData) => {
    showModalRegister({ email: data.email });
  };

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
        className="lowercase h-12 w-80 p-2"
        aria-invalid={errors.email ? 'true' : 'false'}
      />

      {errors.email?.message && (
        <p className="text-red-600 font-bold mb-5" role="alert">
          {errors.email?.message}
        </p>
      )}

      <Button
        label="Criar conta"
        type="submit"
        className="primary-button p-3 disabled:opacity-50 hover:opacity-95 px-5 w-80"
        disabled={!email.length || !!errors.email?.message}
      />

      <Divider className="w-80" />

      {/* <Button
        className="h-1 text-slate-950"
        onClick={() => showTemporaryLoginModal()}
        label="Já começou sua conta? Finalize aqui!"
        link
        type="button"
      /> */}
    </form>
  );
}
