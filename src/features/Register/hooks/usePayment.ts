import { useToast } from '@/shared/hooks/use-toast';

import { useProcessPayment } from './useProcessPayment';
import useWizard from './useWizard';

export function usePayment() {
  const { toast } = useToast();
  const { gotToNextStep, userId, plan } = useWizard();

  const handlePaymentSuccess = () => {
    gotToNextStep();
  };

  const handlePaymentError = () => {
    toast({
      title: 'Erro ao processar pagamento',
      description: 'Verifique os dados do cartão e tente novamente',
      variant: 'destructive',
    });
  };

  const {
    isPending: isPaying,
    mutate: pay,
    ...rest
  } = useProcessPayment({
    userId: userId!,
    plan: plan!,
    onSuccess: handlePaymentSuccess,
    onError: handlePaymentError,
  });

  return {
    isPaying,
    pay,
    ...rest,
  };
}
