import { z } from 'zod';

import { paymentSchema } from '../schemas';
import { Payment } from '../types';

export function buildPaymentPayload(
  values: z.infer<typeof paymentSchema>,
  userId: string,
  plan: Payment['plan']
): Payment {
  return {
    creditCard: {
      cardNumber: values.cardNumber.replace(/\D/g, ''),
      holder: values.holder.toUpperCase(),
      expirationDate: values.expirationDate,
      securityCode: values.securityCode,
      saveCard: false,
      userId,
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
      userId,
    },
    plan: { ...plan },
  };
}
