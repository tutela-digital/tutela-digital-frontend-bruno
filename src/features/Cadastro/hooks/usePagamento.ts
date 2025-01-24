import { z } from 'zod';
import useWizard from './useWizard';
import { useMutation } from '@tanstack/react-query';
import paymentApi from '@/services/paymentApi';
import { useToast } from '@/hooks/use-toast';
import { isValidCPF } from './useCadastrarDadosPessoais';

export interface Pagamento {
  customer: {
    name: string;
    email: string;
    cpf: string;
    phone: string;
    address: {
      street: string;
      number: string;
      complement?: string;
      zipCode: string;
      city: string;
      state: string;
      country: string;
    };
    userId: string;
  };
  plan: {
    name: string;
    amount: number;
    interval: string;
    installments: number;
    trialPeriod: number;
  };
  creditCard: {
    saveCard: boolean;
    cardNumber: string;
    holder: string;
    expirationDate: string;
    securityCode: string;
    userId: string;
  };
}

// Regex para validações
const CARD_NUMBER_REGEX = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^\(\d{2}\)\s9\s\d{4}-\d{4}$/;
const CEP_REGEX = /^\d{5}-\d{3}$/;

// Validador de cartão de crédito (Algoritmo de Luhn)
function isValidCreditCard(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '').split('').map(Number);
  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = digits[i];

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

// Schema de validação do endereço
const addressSchema = z.object({
  street: z
    .string({ required_error: 'Rua é obrigatória' })
    .min(3, 'Endereço muito curto')
    .max(100, 'Endereço muito longo'),
  number: z
    .string({ required_error: 'Número é obrigatório' })
    .min(1, 'Número é obrigatório'),
  complement: z.string().max(50, 'Complemento muito longo').optional(),
  zipCode: z
    .string({ required_error: 'CEP é obrigatório' })
    .regex(CEP_REGEX, 'CEP inválido')
    .refine(
      cep => cep.replace(/\D/g, '').length === 8,
      'CEP deve ter 8 dígitos'
    ),
  city: z
    .string({ required_error: 'Cidade é obrigatória' })
    .min(2, 'Cidade muito curta')
    .max(50, 'Cidade muito longa'),
  state: z
    .string({ required_error: 'Estado é obrigatório' })
    .length(2, 'Use a sigla do estado com 2 letras')
    .toUpperCase(),
  country: z.string({ required_error: 'País é obrigatório' }).default('Brasil'),
});

export const pagamentoSchema = z.object({
  cardNumber: z
    .string({ required_error: 'Número do cartão é obrigatório' })
    .regex(CARD_NUMBER_REGEX, 'Número do cartão inválido 1')
    .refine(isValidCreditCard, 'Número do cartão inválido'),
  holder: z
    .string({ required_error: 'Nome do titular é obrigatório' })
    .min(3, 'Nome muito curto')
    .max(100, 'Nome muito longo')
    .regex(/^[A-Za-zÀ-ÿ\s]*$/, 'Nome deve conter apenas letras'),
  expirationDate: z
    .string({ required_error: 'Data de validade é obrigatória' })
    .regex(
      /^(0[1-9]|1[0-2])\/(20[2-9][0-9])$/,
      'Data de validade inválida (MM/AAAA)'
    )
    .refine(date => {
      const [month, year] = date.split('/').map(Number);
      const expiry = new Date(year, month - 1);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return expiry >= today;
    }, 'Cartão vencido'),
  securityCode: z
    .string({ required_error: 'CVV é obrigatório' })
    .regex(/^\d{3}$/, 'CVV deve ter 3 dígitos'),
  email: z
    .string({ required_error: 'E-mail é obrigatório' })
    .email('E-mail inválido')
    .regex(EMAIL_REGEX, 'Formato de e-mail inválido')
    .min(5, 'E-mail muito curto')
    .max(100, 'E-mail muito longo'),
  address: addressSchema,
  phone: z
    .string({ required_error: 'Celular é obrigatório' })
    .regex(PHONE_REGEX, 'Formato de celular inválido ((XX) 9 XXXX-XXXX)'),
  cpf: z
    .string({ required_error: 'CPF é obrigatório' })
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, 'Formato de CPF inválido')
    .refine(cpf => isValidCPF(cpf), 'CPF inválido'),
});

export function usePagamento() {
  const { toast } = useToast();
  const { gotToNextStep, userId, plano } = useWizard();

  const {
    isPending: isPagando,
    mutate: pagar,
    ...rest
  } = useMutation({
    mutationFn: async (values: z.infer<typeof pagamentoSchema>) => {
      const payload: Pagamento = {
        creditCard: {
          cardNumber: values.cardNumber.replace(/\D/g, ''),
          holder: values.holder.toUpperCase(),
          expirationDate: values.expirationDate,
          securityCode: values.securityCode,
          saveCard: false,
          userId: userId!,
        },
        customer: {
          address: {
            ...values.address,
            state: values.address.state.toUpperCase(),
          },
          cpf: values.cpf,
          email: values.email.toLowerCase(),
          name: values.holder.toUpperCase(),
          phone: values.phone,
          userId: userId!,
        },
        plan: { ...plano!, amount: Math.trunc(plano!.amount * 100) },
      };

      const response = await paymentApi.post('/payments/start', payload, {
        headers: {
          Authorization: 'jwt-from-the-temporary-login',
          'user-id': userId,
        },
      });

      return response.data;
    },
    onSuccess: () => {
      gotToNextStep();
    },
    onError: () => {
      toast({
        title: 'Erro ao processar pagamento',
        description: 'Verifique os dados do cartão e tente novamente',
        variant: 'destructive',
      });
    },
  });

  return {
    isPagando,
    pagar,
    ...rest,
  };
}
