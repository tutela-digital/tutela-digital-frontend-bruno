import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button as Btn } from '@/components/ui/button';
import Button from './Button';
import Input from './Input';
import { showModalCadastro } from '@/features/Cadastro/components/ModalCadastro';
import { showModalLoginTemporario } from './ModalLoginTemporario';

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
    showModalCadastro({ email: data.email });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center"
    >
      <h1 className="text-4xl font-bold mb-5 mt-5">Faça seu cadastro</h1>

      <Input
        placeholder="digite seu e-mail"
        {...register('email')}
        type="text"
        className="mb-0 lowercase"
        aria-invalid={errors.email ? 'true' : 'false'}
      />

      {errors.email?.message && (
        <p className="text-red-600 font-bold mb-5" role="alert">
          {errors.email?.message}
        </p>
      )}

      <Button
        title="Criar conta"
        type="submit"
        className="justify-center"
        disabled={!email.length || !!errors.email?.message}
      />

      <Btn
        variant="link"
        type="button"
        onClick={() => showModalLoginTemporario()}
      >
        Já começou sua conta? Finalize aqui!
      </Btn>
    </form>
  );
}
