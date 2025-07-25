import { z } from 'zod';

import { personalDataSchema } from '../schemas';
import { TermsData } from '../stores/useTermsStore';

export interface TransformedPersonalData {
  name: string;
  cpf_cnpj: string;
  civil_state: string;
  profession: string;
  phone: string;
  birth_date: string;
  email: string;
  cnpj: boolean;
  company_name?: string;
  accept_use_terms: TermsData[];
}

/**
 * Remove caracteres não numéricos de CPF/CNPJ
 */
export function cleanCpfCnpj(cpfCnpj: string): string {
  return cpfCnpj.replace(/\D/g, '');
}

/**
 * Verifica se o documento é CNPJ baseado no tamanho
 */
export function isCnpjDocument(cleanedCpfCnpj: string): boolean {
  return cleanedCpfCnpj.length > 11;
}

/**
 * Formata data de nascimento de DD/MM/YYYY para YYYY-MM-DD
 */
export function formatBirthDate(birthDate: string): string {
  return birthDate.split('/').reverse().join('-');
}

/**
 * Remove caracteres não numéricos do telefone
 */
export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * Transforma os dados do formulário para o formato esperado pela API
 */
export function transformPersonalDataForAPI(
  values: z.infer<typeof personalDataSchema> & {
    accept_use_terms: TermsData[];
  },
  email: string
): TransformedPersonalData {
  const cleanedDocument = cleanCpfCnpj(values.cpf_cnpj);
  const isCnpj = isCnpjDocument(cleanedDocument);
  const formattedDate = formatBirthDate(values.birth_date);

  const baseData: TransformedPersonalData = {
    name: values.name,
    cpf_cnpj: cleanedDocument,
    civil_state: values.civil_state,
    profession: values.profession,
    phone: cleanPhone(values.phone),
    birth_date: formattedDate,
    email,
    cnpj: isCnpj,
    accept_use_terms: values.accept_use_terms,
  };

  // Adiciona company_name apenas se for CNPJ e o campo estiver preenchido
  if (isCnpj && values.company_name?.trim()) {
    baseData.company_name = values.company_name.trim();
  }

  return baseData;
}
