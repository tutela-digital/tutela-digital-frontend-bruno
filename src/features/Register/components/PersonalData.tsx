import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputMask } from 'primereact/inputmask';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';
import { z } from 'zod';

import { Step } from '../hooks/useWizard';
import { personalDataSchema } from '../schemas';
import { TermsData, useTermsStore } from '../stores/useTermsStore';

import FormField from './FormField';
import { showModalTerms } from './ModalTerms';

export interface PersonalDataProps {
  onSubmit: (
    data: z.infer<typeof personalDataSchema> & {
      accept_use_terms: TermsData[];
    }
  ) => void;
}

// SINGLE, MARRIED, DIVORCED, WIDOWED, SEPARETED
const CIVIL_STATES = {
  SINGLE: 'Solteiro',
  MARRIED: 'Casado',
  DIVORCED: 'Divorciado',
  WIDOWED: 'Viúvo',
  SEPARATED: 'Separado',
};

function PersonalData({ onSubmit }: PersonalDataProps) {
  const { termsAccepted, termsData } = useTermsStore();
  const [showCompanyName, setShowCompanyName] = useState(false);

  const form = useForm<z.infer<typeof personalDataSchema>>({
    resolver: zodResolver(personalDataSchema),
    mode: 'onBlur',
    criteriaMode: 'all',
  });

  useEffect(() => {
    const cpfCnpjValue = form.getValues('cpf_cnpj')?.replace(/\D/g, '') || '';
    setShowCompanyName(cpfCnpjValue.length > 11);
  }, [form.watch('cpf_cnpj')]);

  const handleSubmit = (data: z.infer<typeof personalDataSchema>) => {
    if (!termsAccepted) {
      return;
    }

    onSubmit({ ...data, accept_use_terms: termsData! });
  };

  return (
    <>
      <form
        id={Step.DADOS_PESSOAIS}
        className="mx-auto my-10 grid w-5/6 grid-cols-2 gap-4"
        onSubmit={form.handleSubmit(handleSubmit)}
      >
        <FormField name="name" label="Nome" control={form.control}>
          <InputText placeholder="Nome completo" />
        </FormField>

        <FormField name="cpf_cnpj" label="CPF/CNPJ" control={form.control}>
          <InputText placeholder="Somente números" />
        </FormField>

        {showCompanyName && (
          <FormField
            name="company_name"
            label="Razão social"
            control={form.control}
          >
            <InputText placeholder="Razão social" />
          </FormField>
        )}

        <FormField
          name="civil_state"
          label="Estado Civil"
          control={form.control}
        >
          <Dropdown
            options={Object.entries(CIVIL_STATES).map(([key, value]) => ({
              label: value,
              value: key,
            }))}
            optionValue="value"
            optionLabel="label"
            placeholder="Selecione o estado civil"
            onChange={e => {
              const selectedKey = Object.keys(CIVIL_STATES).find(
                key =>
                  CIVIL_STATES[key as keyof typeof CIVIL_STATES] === e.value
              );
              form.setValue('civil_state', selectedKey as string);
            }}
          />
        </FormField>

        <FormField name="profession" label="Profissão" control={form.control}>
          <InputText placeholder="CEO, Prefeito, Advogado..." />
        </FormField>

        <FormField
          name="phone"
          label="Celular (WhatsApp)"
          control={form.control}
        >
          <InputMask mask="(99) 9 9999-9999" placeholder="(99) 9 9999-9999" />
        </FormField>

        <FormField
          name="birth_date"
          label="Data nascimento"
          control={form.control}
        >
          <InputMask mask="99/99/9999" placeholder="DD/MM/AAAA" />
        </FormField>
      </form>
      <div className="flex flex-col items-center gap-2">
        <Button
          onClick={() => showModalTerms()}
          className={classNames('primary-button h-12 px-8')}
          label={
            termsAccepted ? 'Termos aceitos ✓' : 'Ler e aceitar Termos de Uso'
          }
        />
        {!termsAccepted && form.formState.isSubmitted && (
          <span className="text-sm text-red-500">
            É necessário aceitar os termos para continuar
          </span>
        )}
      </div>
    </>
  );
}

export default PersonalData;
