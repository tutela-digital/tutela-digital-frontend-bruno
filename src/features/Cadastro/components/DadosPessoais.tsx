import { useForm } from 'react-hook-form';
import Input from '../../Login/components/Input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../../shared/components/Form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import userApi from '../../../services/userApi';
import { useModal } from '@ebay/nice-modal-react';
import useWizard, { Step } from '../hooks/useWizard';

const formSchema = z.object({
  name: z.string({ required_error: 'Nome é obrigatório' }),
  cpf_cnpj: z.string({ required_error: 'CPF é obrigatório' }),
  phone: z.string({ required_error: 'Celular é obrigatório' }),
  birth_date: z.string({ required_error: 'Data de nascimento é obrigatória' }),
});

function DadosPessoais() {
  const modal = useModal();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const { gotToNextStep } = useWizard();
  const { mutate: onSubmit } = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const formattedDate = values.birth_date.split('/').reverse().join('-');

      const response = await userApi.post<{
        id: string;
      }>('/users/register', {
        ...values,
        birth_date: formattedDate,
        email: modal.args?.email,
      });

      return response.data;
    },
    onSuccess: () => {
      gotToNextStep();
    },
  });

  return (
    <Form {...form}>
      <form
        id={Step.DADOS_PESSOAIS}
        className="my-10 w-5/6 mx-auto grid grid-cols-2 gap-4"
        onSubmit={form.handleSubmit(val => onSubmit(val))}
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => {
            return (
              <FormItem className="flex-1">
                <FormLabel className="text-gray-600 font-bold text-base">
                  Nome
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Nome completo"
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

        <FormField
          control={form.control}
          name="cpf_cnpj"
          render={({ field }) => {
            return (
              <FormItem className="flex-1">
                <FormLabel className="text-gray-600 font-bold text-base">
                  CPF
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="123.456.789-10"
                    mask="999.999.999-99"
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

        <FormField
          control={form.control}
          name="birth_date"
          render={({ field }) => {
            return (
              <FormItem className="flex-1">
                <FormLabel className="text-gray-600 font-bold text-base">
                  Data nascimento
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="DD/MM/AAAA"
                    mask="99/99/9999"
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
      </form>
    </Form>
  );
}

export default DadosPessoais;
