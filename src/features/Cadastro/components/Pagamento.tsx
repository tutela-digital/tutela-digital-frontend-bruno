import { useForm } from 'react-hook-form';
import Input from '../../Login/components/Input';
import { z } from 'zod';
import { pagamentoSchema } from '../schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/Form';
import { Step } from '../hooks/useWizard';
import { ScrollArea } from '@radix-ui/react-scroll-area';

export interface PagamentoProps {
  onSubmit: (data: z.infer<typeof pagamentoSchema>) => void;
}

export default function Pagamento({ onSubmit }: PagamentoProps) {
  const form = useForm<z.infer<typeof pagamentoSchema>>({
    resolver: zodResolver(pagamentoSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  return (
    <ScrollArea className="max-h-[70vh] h-full overflow-y-scroll">
      <Form {...form}>
        <form
          id={Step.PAGAMENTO}
          className="my-10 w-2/4 mx-auto"
          onSubmit={form.handleSubmit(val => {
            onSubmit(val);
          })}
        >
          <FormField
            control={form.control}
            name="cardNumber"
            render={({ field }) => {
              return (
                <FormItem className="flex-1">
                  <FormLabel className="text-gray-600 font-bold text-base">
                    Número do cartão
                  </FormLabel>
                  <FormControl>
                    <Input
                      mask="9999-9999-9999-9999"
                      placeholder="1234-5678-9876-5432"
                      type="text"
                      className="mb-0 shadow-none w-full rounded-xl mt-0"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <FormField
            control={form.control}
            name="holder"
            render={({ field }) => {
              return (
                <FormItem className="flex-1 mt-4">
                  <FormLabel className="text-gray-600 font-bold text-base">
                    Nome impresso no cartão
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex: RODOLFO D. RAMOS"
                      type="text"
                      className="mb-0 shadow-none w-full rounded-xl mt-0 uppercase placeholder:normal-case"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />

          <div className="flex gap-4 mt-4">
            <FormField
              control={form.control}
              name="expirationDate"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Data de validade
                    </FormLabel>
                    <FormControl>
                      <Input
                        mask="99/9999"
                        placeholder="12/2032"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0 uppercase"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="securityCode"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      CVV
                    </FormLabel>
                    <FormControl>
                      <Input
                        mask="999"
                        placeholder="Ex: 999"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>

          <div className="flex gap-4 mt-4">
            <FormField
              control={form.control}
              name="cpf"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      CPF
                    </FormLabel>
                    <FormControl>
                      <Input
                        mask="999.999.999-99"
                        placeholder="1234.5678.9876-54"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Celular (WhatsApp)
                    </FormLabel>
                    <FormControl>
                      <Input
                        mask="(99) 9 9999-9999"
                        placeholder="(99) 9 9999-9999"
                        type="text"
                        className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>

          <div className="mt-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      E-mail
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="ex: rodolfo@tutela.com.br"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>

          <div className="mt-4">
            <FormField
              control={form.control}
              name="address.street"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Endereço
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Rua do limoeiro, 123"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>
          <div className="flex gap-4 mt-4">
            <FormField
              control={form.control}
              name="address.number"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Número
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: 123"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="address.complement"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Complemento
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Apto 123"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>
          <div className="flex gap-4 mt-4">
            <FormField
              control={form.control}
              name="address.zipCode"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      CEP
                    </FormLabel>
                    <FormControl>
                      <Input
                        mask="99999-999"
                        placeholder="12345-678"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="address.city"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Cidade
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: São Paulo"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>

          <div className="flex gap-4 mt-4">
            <FormField
              control={form.control}
              name="address.state"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      Estado
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: SP"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            <FormField
              control={form.control}
              name="address.country"
              render={({ field }) => {
                return (
                  <FormItem className="flex-1">
                    <FormLabel className="text-gray-600 font-bold text-base">
                      País
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ex: Brasil"
                        type="text"
                        className="mb-0 shadow-none w-full rounded-xl mt-0"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />
          </div>
        </form>
      </Form>
    </ScrollArea>
  );
}
