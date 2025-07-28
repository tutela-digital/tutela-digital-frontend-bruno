import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import paymentApi from '@/services/paymentApi';

import { paymentSchema } from '../schemas';
import { Payment } from '../types';
import { buildPaymentPayload } from '../utils/paymentUtils';

interface UseProcessPaymentOptions {
  userId: string;
  plan: Payment['plan'];
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useProcessPayment({
  userId,
  plan,
  onSuccess,
  onError,
}: UseProcessPaymentOptions) {
  return useMutation({
    mutationFn: async (values: z.infer<typeof paymentSchema>) => {
      const payload = buildPaymentPayload(values, userId, plan);

      const response = await paymentApi.post('/payments/start', payload, {
        headers: {
          Authorization: 'jwt-from-the-temporary-login',
          'user-id': userId,
        },
      });

      return response.data;
    },
    onSuccess,
    onError,
  });
}
