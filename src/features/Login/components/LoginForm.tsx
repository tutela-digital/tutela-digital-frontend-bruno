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
  termos: z.boolean().refine(val => val === true, {
    message: 'Você precisa aceitar os termos',
  }),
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
      termos: false,
      email: '',
    },
    mode: 'onBlur', // Validação ao perder foco
    criteriaMode: 'all', // Valida todos os campos ao perder foco
  });

  const termos = watch('termos');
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

      <div className="flex items-center mb-4 mt-2">
        <input
          id="terms-checkbox"
          type="checkbox"
          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          {...register('termos')}
        />
        <label
          htmlFor="terms-checkbox"
          className="ms-2 text-lg font-medium text-black"
        >
          Eu aceito os <strong>Termos de uso</strong>
        </label>
      </div>

      <Button
        title="Criar conta"
        type="submit"
        className="justify-center"
        disabled={!termos || !email.length || !!errors.email?.message}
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
