import { z } from 'zod';
import useWizard from './useWizard';
import { useMutation } from '@tanstack/react-query';
import paymentApi from '@/services/paymentApi';
import { useToast } from '@/shared/hooks/use-toast';
import { pagamentoSchema } from '../schemas';
import { Pagamento } from '../types';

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
