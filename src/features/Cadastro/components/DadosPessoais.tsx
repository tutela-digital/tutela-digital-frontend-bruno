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
import { Button } from '@/components/ui/button';
import { showModalTermos } from './ModalTermos';
import { TermoData, useTermosStore } from '../stores/useTermosStore';

export interface DadosPessoaisProps {
  onSubmit: (
    data: z.infer<typeof dadosPessoaisSchema> & {
      accept_use_terms: TermoData[];
    }
  ) => void;
}

function DadosPessoais({ onSubmit }: DadosPessoaisProps) {
  const { termosAceitos, termosData } = useTermosStore();

  const form = useForm<z.infer<typeof dadosPessoaisSchema>>({
    resolver: zodResolver(dadosPessoaisSchema),
    mode: 'onBlur', // Validação ao perder foco
    criteriaMode: 'all', // Valida todos os campos ao perder foco
  });

  const handleSubmit = (data: z.infer<typeof dadosPessoaisSchema>) => {
    if (!termosAceitos) {
      // Se os termos não forem aceitos, não submeta o formulário
      return;
    }

    onSubmit({ ...data, accept_use_terms: termosData! });
  };

  return (
    <>
      <Form {...form}>
        <form
          id={Step.DADOS_PESSOAIS}
          className="my-10 w-5/6 mx-auto grid grid-cols-2 gap-4"
          onSubmit={form.handleSubmit(handleSubmit)}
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
      <div className="flex flex-col items-center gap-2">
        <Button
          onClick={() => showModalTermos()}
          className="text-center w-auto block py-1 border-primary bg-primary border-2 rounded-3xl"
        >
          {termosAceitos ? 'Termos aceitos ✓' : 'Ler e aceitar Termos de Uso'}
        </Button>
        {!termosAceitos && form.formState.isSubmitted && (
          <span className="text-sm text-red-500">
            É necessário aceitar os termos para continuar
          </span>
        )}
      </div>
    </>
  );
}

export default DadosPessoais;
