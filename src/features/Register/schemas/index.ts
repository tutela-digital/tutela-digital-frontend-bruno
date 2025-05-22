import { z } from 'zod';
import { isValidCPForCNPJ, isValidCreditCard } from '../validators';

// Regex constants
export const CARD_NUMBER_REGEX = /^\d{4}-\d{4}-\d{4}-\d{4}$/;
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const PHONE_REGEX = /^\(\d{2}\)\s9\s\d{4}-\d{4}$/;
export const CEP_REGEX = /^\d{5}-\d{3}$/;

// Address Schema
export const addressSchema = z.object({
  street: z
    .string({ required_error: 'Rua é obrigatória' })
    .min(3, 'Endereço muito curto')
    .max(100, 'Endereço muito longo'),
  number: z
    .string({ required_error: 'Número é obrigatório' })
    .min(1, 'Número é obrigatório'),
  complement: z.string().max(50, 'Complemento muito longo').optional(),
  zipCode: z
    .string({ required_error: 'CEP é obrigatório' })
    .regex(CEP_REGEX, 'CEP inválido')
    .refine(
      cep => cep.replace(/\D/g, '').length === 8,
      'CEP deve ter 8 dígitos'
    ),
  city: z
    .string({ required_error: 'Cidade é obrigatória' })
    .min(2, 'Cidade muito curta')
    .max(50, 'Cidade muito longa'),
  state: z
    .string({ required_error: 'Estado é obrigatório' })
    .length(2, 'Use a sigla do estado com 2 letras')
    .toUpperCase(),
  country: z.string({ required_error: 'País é obrigatório' }).default('Brasil'),
});

// Dados Pessoais Schema
export const personalDataSchema = z.object({
  name: z
    .string({ required_error: 'Nome é obrigatório' })
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres')
    .regex(/^[a-zA-ZÀ-ÿ\s]*$/, 'Nome deve conter apenas letras e espaços'),
  company_name: z.string().optional(),
  cpf_cnpj: z
    .string({ required_error: 'CPF é obrigatório' })
    .min(11, 'CPF/CNPJ deve ter no minimo 11 caracteres')
    .max(14, 'CPF/CNPJ deve ter no máximo 14 caracteres')
    .regex(/^\d+$/, 'Digite apenas números')
    .refine(cpf => isValidCPForCNPJ(cpf), 'CPF/CNPJ inválido'),
  phone: z
    .string({ required_error: 'Celular é obrigatório' })
    .length(
      16,
      'Celular deve ter 16 caracteres incluindo parênteses, espaço e traço'
    )
    .regex(/^\(\d{2}\)\s9\s\d{4}-\d{4}$/, 'Formato de celular inválido'),
  birth_date: z
    .string({ required_error: 'Data de nascimento é obrigatória' })
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/(19|20)\d\d$/,
      'Formato de data inválido (DD/MM/AAAA)'
    )
    .refine(date => {
      const [day, month, year] = date.split('/').map(Number);
      const birthDate = new Date(year, month - 1, day);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 18;
    }, 'Você deve ter pelo menos 18 anos'),
  civil_state: z
    .string({ required_error: 'Estado civil é obrigatório' })
    .min(3, 'Estado civil deve ter no mínimo 3 caracteres')
    .max(100, 'Estado civil deve ter no máximo 100 caracteres')
    .regex(
      /^[a-zA-ZÀ-ÿ\s]*$/,
      'Estado civil deve conter apenas letras e espaços'
    ),
  profession: z
    .string({ required_error: 'Profissão é obrigatório' })
    .min(3, 'Profissão deve ter no mínimo 3 caracteres')
    .max(100, 'Profissão deve ter no máximo 100 caracteres'),
});

// Pagamento Schema
export const paymentSchema = z.object({
  cardNumber: z
    .string({ required_error: 'Número do cartão é obrigatório' })
    .regex(CARD_NUMBER_REGEX, 'Número do cartão inválido 1')
    .refine(isValidCreditCard, 'Número do cartão inválido'),
  holder: z
    .string({ required_error: 'Nome do titular é obrigatório' })
    .min(3, 'Nome muito curto')
    .max(100, 'Nome muito longo')
    .regex(/^[A-Za-zÀ-ÿ\s]*$/, 'Nome deve conter apenas letras'),
  expirationDate: z
    .string({ required_error: 'Data de validade é obrigatória' })
    .regex(
      /^(0[1-9]|1[0-2])\/(20[2-9][0-9])$/,
      'Data de validade inválida (MM/AAAA)'
    )
    .refine(date => {
      const [month, year] = date.split('/').map(Number);
      const expiry = new Date(year, month - 1);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return expiry >= today;
    }, 'Cartão vencido'),
  securityCode: z
    .string({ required_error: 'CVV é obrigatório' })
    .regex(/^\d{3}$/, 'CVV deve ter 3 dígitos'),
  email: z
    .string({ required_error: 'E-mail é obrigatório' })
    .email('E-mail inválido')
    .regex(EMAIL_REGEX, 'Formato de e-mail inválido')
    .min(5, 'E-mail muito curto')
    .max(100, 'E-mail muito longo'),
  address: addressSchema,
  phone: z
    .string({ required_error: 'Celular é obrigatório' })
    .regex(PHONE_REGEX, 'Formato de celular inválido ((XX) 9 XXXX-XXXX)'),
  cpf_cnpj: z
    .string({ required_error: 'CPF/CNPJ é obrigatório' })
    .min(11, 'CPF/CNPJ deve ter no minimo 11 caracteres')
    .max(14, 'CPF/CNPJ deve ter no máximo 14 caracteres')
    .regex(/^\d+$/, 'Digite apenas números')
    .refine(cpf => isValidCPForCNPJ(cpf), 'CPF/CNPJ inválido'),
});
