import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Step } from '../hooks/useWizard';
import { dadosPessoaisSchema } from '../schemas';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputMask } from 'primereact/inputmask';
import { classNames } from 'primereact/utils';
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
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  const handleSubmit = (data: z.infer<typeof dadosPessoaisSchema>) => {
    if (!termosAceitos) {
      return;
    }

    onSubmit({ ...data, accept_use_terms: termosData! });
  };

  const getFormErrorClass = (fieldName: string) => {
    return classNames({
      'p-invalid':
        form.formState.errors[fieldName as keyof typeof form.formState.errors],
    });
  };

  return (
    <>
      <form
        id={Step.DADOS_PESSOAIS}
        className="my-10 w-5/6 mx-auto grid grid-cols-2 gap-4"
        onSubmit={form.handleSubmit(handleSubmit)}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-slate-600 font-bold text-base">
            Nome
          </label>
          <InputText
            id="name"
            placeholder="Nome completo"
            className={classNames('w-full', getFormErrorClass('name'))}
            {...form.register('name')}
          />
          {form.formState.errors.name && (
            <small className="text-red-500">
              {form.formState.errors.name.message}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="cpf_cnpj"
            className="text-slate-600 font-bold text-base"
          >
            CPF
          </label>
          <InputMask
            id="cpf_cnpj"
            mask="999.999.999-99"
            placeholder="123.456.789-10"
            className={classNames('w-full', getFormErrorClass('cpf_cnpj'))}
            {...form.register('cpf_cnpj')}
          />
          {form.formState.errors.cpf_cnpj && (
            <small className="text-red-500">
              {form.formState.errors.cpf_cnpj.message}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-slate-600 font-bold text-base">
            Celular (WhatsApp)
          </label>
          <InputMask
            id="phone"
            mask="(99) 9 9999-9999"
            placeholder="(99) 9 9999-9999"
            className={classNames('w-full', getFormErrorClass('phone'))}
            {...form.register('phone')}
          />
          {form.formState.errors.phone && (
            <small className="text-red-500">
              {form.formState.errors.phone.message}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="birth_date"
            className="text-slate-600 font-bold text-base"
          >
            Data nascimento
          </label>
          <InputMask
            id="birth_date"
            mask="99/99/9999"
            placeholder="DD/MM/AAAA"
            className={classNames('w-full', getFormErrorClass('birth_date'))}
            {...form.register('birth_date')}
          />
          {form.formState.errors.birth_date && (
            <small className="text-red-500">
              {form.formState.errors.birth_date.message}
            </small>
          )}
        </div>
      </form>
      <div className="flex flex-col items-center gap-2">
        <Button
          onClick={() => showModalTermos()}
          className={classNames('primary-button h-12 px-8')}
          label={
            termosAceitos ? 'Termos aceitos ✓' : 'Ler e aceitar Termos de Uso'
          }
        />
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
