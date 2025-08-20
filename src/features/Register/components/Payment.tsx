import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { ScrollPanel } from 'primereact/scrollpanel';
import { z } from 'zod';

import { Step } from '../hooks/useWizard';
import { paymentSchema } from '../schemas';

import FormField from './FormField';

type PaymentFormData = z.infer<typeof paymentSchema>;

export interface PaymentProps {
  onSubmit: (data: PaymentFormData) => void;
}

export default function Payment({ onSubmit }: PaymentProps) {
  const form = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
    defaultValues: {
      address: {
        country: 'Brasil',
      },
    },
  });

  return (
    <ScrollPanel className="h-full max-h-[70vh] overflow-y-scroll">
      <form
        id={Step.PAGAMENTO}
        className="mx-auto my-10 w-2/4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-4">
          <FormField
            name="cardNumber"
            label="Número do cartão"
            control={form.control}
          >
            <InputMask
              mask="9999-9999-9999-9999"
              placeholder="1234-5678-9876-5432"
            />
          </FormField>

          <FormField
            name="holder"
            label="Nome impresso no cartão"
            control={form.control}
          >
            <InputText
              placeholder="Ex: RODOLFO D. RAMOS"
              className="uppercase placeholder:normal-case"
            />
          </FormField>

          <div className="flex justify-between">
            <FormField
              name="expirationDate"
              label="Data de validade"
              control={form.control}
            >
              <InputMask mask="99/9999" placeholder="12/2032" />
            </FormField>

            <FormField name="securityCode" label="CVV" control={form.control}>
              <InputMask mask="999" placeholder="Ex: 999" />
            </FormField>
          </div>

          <div className="flex justify-between">
            <FormField name="cpf_cnpj" label="CPF/CNPJ" control={form.control}>
              <InputText placeholder="Somente números" />
            </FormField>

            <FormField
              name="phone"
              label="Celular (WhatsApp)"
              control={form.control}
            >
              <InputMask
                mask="(99) 9 9999-9999"
                placeholder="(99) 9 9999-9999"
              />
            </FormField>
          </div>

          <FormField name="email" label="E-mail" control={form.control}>
            <InputText placeholder="ex: rodolfo@tutela.com.br" />
          </FormField>

          <FormField
            name="address.street"
            label="Endereço"
            control={form.control}
          >
            <InputText placeholder="Ex: Rua do limoeiro, 123" />
          </FormField>

          <div className="flex justify-between">
            <FormField
              name="address.number"
              label="Número"
              control={form.control}
            >
              <InputText placeholder="Ex: 123" />
            </FormField>

            <FormField
              name="address.complement"
              label="Complemento"
              control={form.control}
            >
              <InputText placeholder="Ex: Apto 123" />
            </FormField>
          </div>

          <div className="flex justify-between">
            <FormField
              name="address.zipCode"
              label="CEP"
              control={form.control}
            >
              <InputMask mask="99999-999" placeholder="12345-678" />
            </FormField>

            <FormField
              name="address.city"
              label="Cidade"
              control={form.control}
            >
              <InputText placeholder="Ex: São Paulo" />
            </FormField>
          </div>

          <div className="flex justify-between">
            <FormField
              name="address.state"
              label="Estado"
              control={form.control}
            >
              <InputText placeholder="Ex: SP" />
            </FormField>

            <FormField
              name="address.country"
              label="País"
              control={form.control}
            >
              <InputText placeholder="Ex: Brasil" />
            </FormField>
          </div>
        </div>
      </form>
    </ScrollPanel>
  );
}
