import userApi from '@/services/userApi';
import { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import useWizard from './useWizard';
import { useToast } from '@/hooks/use-toast';

export const dadosPessoaisFormSchema = z.object({
  name: z.string({ required_error: 'Nome é obrigatório' }),
  cpf_cnpj: z.string({ required_error: 'CPF é obrigatório' }),
  phone: z.string({ required_error: 'Celular é obrigatório' }),
  birth_date: z.string({ required_error: 'Data de nascimento é obrigatória' }),
});

function useCadastrarDadosPessoais() {
  const modal = useModal();
  const { toast } = useToast();
  const { gotToNextStep, setUserId, setLoginTemporario } = useWizard();

  const {
    mutate: cadastrarDadosPessoais,
    isPending: cadastrandoDadosPessoais,
    ...rest
  } = useMutation({
    mutationFn: async (values: z.infer<typeof dadosPessoaisFormSchema>) => {
      const formattedDate = values.birth_date.split('/').reverse().join('-');

      const response = await userApi.post<{
        id: string;
      }>('/users/register', {
        ...values,
        birth_date: formattedDate,
        email: modal.args?.email,
      });

      setLoginTemporario({
        birth_date: formattedDate,
        cpf_cnpj: values.cpf_cnpj,
      });

      return response.data;
    },
    onSuccess: data => {
      setUserId(data.id);
      gotToNextStep();
    },
    onError: () => {
      toast({
        title: 'Erro ao cadastrar dados pessoais',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });
    },
  });

  return {
    cadastrandoDadosPessoais,
    cadastrarDadosPessoais,
    ...rest,
  };
}

export default useCadastrarDadosPessoais;
