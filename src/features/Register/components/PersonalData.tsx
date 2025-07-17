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
            CPF/CNPJ
          </label>
          <InputText
            id="cpf_cnpj"
            placeholder="Somente números"
            className={classNames('w-full', getFormErrorClass('cpf_cnpj'))}
            {...form.register('cpf_cnpj')}
          />
          {form.formState.errors.cpf_cnpj && (
            <small className="text-red-500">
              {form.formState.errors.cpf_cnpj.message}
            </small>
          )}
        </div>

        {showCompanyName && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="company_name"
              className="text-slate-600 font-bold text-base"
            >
              Razão social
            </label>
            <InputText
              id="company_name"
              placeholder="Razão social"
              className={classNames(
                'w-full',
                getFormErrorClass('company_name')
              )}
              {...form.register('company_name')}
            />
            {form.formState.errors.company_name && (
              <small className="text-red-500">
                {form.formState.errors.company_name.message}
              </small>
            )}
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label
            htmlFor="civil_state"
            className="text-slate-600 font-bold text-base"
          >
            Estado Civil
          </label>
          <Dropdown
            id="civil_state"
            options={Object.entries(CIVIL_STATES).map(([, value]) => ({
              label: value,
              value: value,
            }))}
            optionValue="value"
            optionLabel="label"
            placeholder="Selecione o estado civil"
            className={classNames('w-full', getFormErrorClass('civil_state'))}
            value={
              CIVIL_STATES[
                form.watch('civil_state') as keyof typeof CIVIL_STATES
              ]
            }
            onChange={e => {
              const selectedKey = Object.keys(CIVIL_STATES).find(
                key =>
                  CIVIL_STATES[key as keyof typeof CIVIL_STATES] === e.value
              );
              form.setValue('civil_state', selectedKey as string);
            }}
          />
          {form.formState.errors.civil_state && (
            <small className="text-red-500">
              {form.formState.errors.civil_state.message}
            </small>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="profession"
            className="text-slate-600 font-bold text-base"
          >
            Profissão
          </label>
          <InputText
            id="profession"
            placeholder="CEO, Prefeito, Advogado..."
            className={classNames('w-full', getFormErrorClass('profession'))}
            {...form.register('profession')}
          />
          {form.formState.errors.profession && (
            <small className="text-red-500">
              {form.formState.errors.profession.message}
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
