import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import paymentApi from '@/services/paymentApi';
import { useToast } from '@/shared/hooks/use-toast';

import { paymentSchema } from '../schemas';
import { Payment } from '../types';

import useWizard from './useWizard';

export function usePayment() {
  const { toast } = useToast();
  const { gotToNextStep, userId, plan: plan } = useWizard();

  const {
    isPending: isPaying,
    mutate: pay,
    ...rest
  } = useMutation({
    mutationFn: async (values: z.infer<typeof paymentSchema>) => {
      const payload: Payment = {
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
          // nao trocar o nome para cpf_cnpj, pois o backend espera cpf
          cpf: values.cpf_cnpj,
          email: values.email.toLowerCase(),
          name: values.holder.toUpperCase(),
          phone: values.phone,
          userId: userId!,
        },
        plan: { ...plan! },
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
    isPaying: isPaying,
    pay: pay,
    ...rest,
  };
}
