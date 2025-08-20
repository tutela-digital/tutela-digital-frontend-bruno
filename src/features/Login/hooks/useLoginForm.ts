import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loginSchema = z.object({
  email: z.string().min(1, 'Email é obrigatório').email('Email inválido'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

interface UseLoginFormProps {
  onSuccess: (data: LoginFormData) => void;
}

export function useLoginForm({ onSuccess }: UseLoginFormProps) {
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
    onSuccess(data);
  };

  return {
    email,
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
}
