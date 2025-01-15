import { z } from 'zod';
import useWizard from './useWizard';
import { useMutation } from '@tanstack/react-query';
import paymentApi from '@/services/paymentApi';
import { useToast } from '@/hooks/use-toast';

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

export const pagamentoSchema = z.object({
  cardNumber: z.string({ message: 'Campo obrigatorio' }),
  holder: z.string({ message: 'Campo obrigatorio' }),
  expirationDate: z.string({ message: 'Campo obrigatorio' }),
  securityCode: z.string({ message: 'Campo obrigatorio' }),
  email: z.string({ message: 'Campo obrigatorio' }),
  address: z.object({
    street: z.string({ message: 'Campo obrigatorio' }),
    number: z.string({ message: 'Campo obrigatorio' }),
    complement: z.string().optional(),
    zipCode: z.string({ message: 'Campo obrigatorio' }),
    city: z.string({ message: 'Campo obrigatorio' }),
    state: z.string({ message: 'Campo obrigatorio' }),
    country: z.string({ message: 'Campo obrigatorio' }),
  }),
  phone: z.string({ message: 'Campo obrigatorio' }),
  cpf: z.string({ message: 'Campo obrigatorio' }),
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
          holder: values.holder,
          expirationDate: values.expirationDate,
          securityCode: values.securityCode,
          saveCard: false,
          userId: userId!,
        },
        customer: {
          address: values.address,
          cpf: values.cpf,
          email: values.email,
          name: values.holder,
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
        title: 'Erro ao pagar',
        description: 'Tente novamente mais tarde',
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
