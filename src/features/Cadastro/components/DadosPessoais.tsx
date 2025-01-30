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
import { Step } from '../hooks/useWizard';
import { dadosPessoaisSchema } from '../schemas';

export interface DadosPessoaisProps {
  onSubmit: (data: z.infer<typeof dadosPessoaisSchema>) => void;
}

function DadosPessoais({ onSubmit }: DadosPessoaisProps) {
  const form = useForm<z.infer<typeof dadosPessoaisSchema>>({
    resolver: zodResolver(dadosPessoaisSchema),
    mode: 'onBlur', // Validação ao perder foco
    criteriaMode: 'all', // Valida todos os campos ao perder foco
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
