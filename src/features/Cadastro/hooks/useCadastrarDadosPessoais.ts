import userApi from '@/services/userApi';
import { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import useWizard from './useWizard';
import { useToast } from '@/hooks/use-toast';

export function isValidCPF(cpf: string): boolean {
  // Remove caracteres não numéricos
  const cleanCPF = cpf.replace(/\D/g, '');

  // Verifica se tem 11 dígitos
  if (cleanCPF.length !== 11) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cleanCPF)) return false;

  // Converte string para array de números
  const cpfArray = cleanCPF.split('').map(Number);

  // Calcula primeiro dígito verificador
  const calcFirstDigit = cpfArray
    .slice(0, 9)
    .reduce((acc, curr, i) => acc + curr * (10 - i), 0);
  const firstDigit = calcFirstDigit % 11 < 2 ? 0 : 11 - (calcFirstDigit % 11);

  // Verifica primeiro dígito
  if (firstDigit !== cpfArray[9]) return false;

  // Calcula segundo dígito verificador
  const calcSecondDigit = cpfArray
    .slice(0, 10)
    .reduce((acc, curr, i) => acc + curr * (11 - i), 0);
  const secondDigit =
    calcSecondDigit % 11 < 2 ? 0 : 11 - (calcSecondDigit % 11);

  // Verifica segundo dígito
  return secondDigit === cpfArray[10];
}

export const dadosPessoaisFormSchema = z.object({
  name: z
    .string({ required_error: 'Nome é obrigatório' })
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .regex(/^[a-zA-ZÀ-ÿ\s]*$/, 'Nome deve conter apenas letras e espaços'),
  cpf_cnpj: z
    .string({ required_error: 'CPF é obrigatório' })
    .length(14, 'CPF deve ter 14 caracteres incluindo pontos e traço')
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'Formato de CPF inválido')
    .refine(cpf => isValidCPF(cpf), 'CPF inválido'),
  phone: z
    .string({ required_error: 'Celular é obrigatório' })
    .length(
      16,
      'Celular deve ter 16 caracteres incluindo parênteses, espaço e traço'
    )
    .regex(/^\(\d{2}\)\s9\s\d{4}-\d{4}$/, 'Formato de celular inválido'),
  birth_date: z
    .string({ required_error: 'Data de nascimento é obrigatória' })
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/(19|20)\d\d$/,
      'Formato de data inválido (DD/MM/AAAA)'
    )
    .refine(date => {
      const [day, month, year] = date.split('/').map(Number);
      const birthDate = new Date(year, month - 1, day);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 18;
    }, 'Você deve ter pelo menos 18 anos'),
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
