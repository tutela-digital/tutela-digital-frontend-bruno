import { Controller,useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { ScrollPanel } from 'primereact/scrollpanel';
import { classNames } from 'primereact/utils';
import { z } from 'zod';

import { Step } from '../hooks/useWizard';
import { paymentSchema } from '../schemas';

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
    <ScrollPanel className="max-h-[70vh] h-full overflow-y-scroll">
      <form
        id={Step.PAGAMENTO}
        className="my-10 w-2/4 mx-auto"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="cardNumber"
              className="text-slate-600 font-bold text-base"
            >
              Número do cartão
            </label>
            <Controller
              name="cardNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                  <InputMask
                    id={field.name}
                    mask="9999-9999-9999-9999"
                    placeholder="1234-5678-9876-5432"
                    className={classNames('w-full ', {
                      'p-invalid': fieldState.error,
                    })}
                    {...field}
                  />
                  {fieldState.error && (
                    <small className="text-red-500">
                      {fieldState.error.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="holder"
              className="text-slate-600 font-bold text-base"
            >
              Nome impresso no cartão
            </label>
            <Controller
              name="holder"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                  <InputText
                    id={field.name}
                    placeholder="Ex: RODOLFO D. RAMOS"
                    className={classNames(
                      'w-full  uppercase placeholder:normal-case',
                      {
                        'p-invalid': fieldState.error,
                      }
                    )}
                    {...field}
                  />
                  {fieldState.error && (
                    <small className="text-red-500">
                      {fieldState.error.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="expirationDate"
                className="text-slate-600 font-bold text-base"
              >
                Data de validade
              </label>
              <Controller
                name="expirationDate"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputMask
                      id={field.name}
                      mask="99/9999"
                      placeholder="12/2032"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="securityCode"
                className="text-slate-600 font-bold text-base"
              >
                CVV
              </label>
              <Controller
                name="securityCode"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputMask
                      id={field.name}
                      mask="999"
                      placeholder="Ex: 999"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="cpf_cnpj"
                className="text-slate-600 font-bold text-base"
              >
                CPF/CNPJ
              </label>
              <Controller
                name="cpf_cnpj"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Somente números"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="phone"
                className="text-slate-600 font-bold text-base"
              >
                Celular (WhatsApp)
              </label>
              <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputMask
                      id={field.name}
                      mask="(99) 9 9999-9999"
                      placeholder="(99) 9 9999-9999"
                      className={classNames('w-full  lowercase', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-slate-600 font-bold text-base"
            >
              E-mail
            </label>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                  <InputText
                    id={field.name}
                    placeholder="ex: rodolfo@tutela.com.br"
                    className={classNames('w-full ', {
                      'p-invalid': fieldState.error,
                    })}
                    {...field}
                  />
                  {fieldState.error && (
                    <small className="text-red-500">
                      {fieldState.error.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          {/* Address Fields */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="address.street"
              className="text-slate-600 font-bold text-base"
            >
              Endereço
            </label>
            <Controller
              name="address.street"
              control={form.control}
              render={({ field, fieldState }) => (
                <>
                  <InputText
                    id={field.name}
                    placeholder="Ex: Rua do limoeiro, 123"
                    className={classNames('w-full ', {
                      'p-invalid': fieldState.error,
                    })}
                    {...field}
                  />
                  {fieldState.error && (
                    <small className="text-red-500">
                      {fieldState.error.message}
                    </small>
                  )}
                </>
              )}
            />
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.number"
                className="text-slate-600 font-bold text-base"
              >
                Número
              </label>
              <Controller
                name="address.number"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Ex: 123"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.complement"
                className="text-slate-600 font-bold text-base"
              >
                Complemento
              </label>
              <Controller
                name="address.complement"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Ex: Apto 123"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.zipCode"
                className="text-slate-600 font-bold text-base"
              >
                CEP
              </label>
              <Controller
                name="address.zipCode"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputMask
                      id={field.name}
                      mask="99999-999"
                      placeholder="12345-678"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.city"
                className="text-slate-600 font-bold text-base"
              >
                Cidade
              </label>
              <Controller
                name="address.city"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Ex: São Paulo"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.state"
                className="text-slate-600 font-bold text-base"
              >
                Estado
              </label>
              <Controller
                name="address.state"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Ex: SP"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="address.country"
                className="text-slate-600 font-bold text-base"
              >
                País
              </label>
              <Controller
                name="address.country"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <InputText
                      id={field.name}
                      placeholder="Ex: Brasil"
                      className={classNames('w-full ', {
                        'p-invalid': fieldState.error,
                      })}
                      {...field}
                    />
                    {fieldState.error && (
                      <small className="text-red-500">
                        {fieldState.error.message}
                      </small>
                    )}
                  </>
                )}
              />
            </div>
          </div>
        </div>
      </form>
    </ScrollPanel>
  );
}
