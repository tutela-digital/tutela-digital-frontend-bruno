import { describe, expect, it } from 'vitest';

import {
  cleanCpfCnpj,
  cleanPhone,
  formatBirthDate,
  isCnpjDocument,
  transformPersonalDataForAPI,
} from '../personalDataUtils';

describe('personalDataUtils', () => {
  describe('cleanCpfCnpj', () => {
    it('should remove non-numeric characters from CPF', () => {
      expect(cleanCpfCnpj('123.456.789-10')).toBe('12345678910');
      expect(cleanCpfCnpj('123 456 789 10')).toBe('12345678910');
      expect(cleanCpfCnpj('12345678910')).toBe('12345678910');
    });

    it('should remove non-numeric characters from CNPJ', () => {
      expect(cleanCpfCnpj('12.345.678/0001-90')).toBe('12345678000190');
      expect(cleanCpfCnpj('12345678000190')).toBe('12345678000190');
    });
  });

  describe('isCnpjDocument', () => {
    it('should return true for CNPJ (more than 11 digits)', () => {
      expect(isCnpjDocument('12345678000190')).toBe(true);
    });

    it('should return false for CPF (11 digits or less)', () => {
      expect(isCnpjDocument('12345678910')).toBe(false);
      expect(isCnpjDocument('1234567891')).toBe(false);
    });
  });

  describe('formatBirthDate', () => {
    it('should format date from DD/MM/YYYY to YYYY-MM-DD', () => {
      expect(formatBirthDate('15/03/1990')).toBe('1990-03-15');
      expect(formatBirthDate('01/01/2000')).toBe('2000-01-01');
      expect(formatBirthDate('31/12/1985')).toBe('1985-12-31');
    });
  });

  describe('cleanPhone', () => {
    it('should remove non-numeric characters from phone', () => {
      expect(cleanPhone('(11) 9 1234-5678')).toBe('11912345678');
      expect(cleanPhone('11 91234 5678')).toBe('11912345678');
      expect(cleanPhone('11912345678')).toBe('11912345678');
    });
  });

  describe('transformPersonalDataForAPI', () => {
    const mockValues = {
      name: 'João Silva',
      cpf_cnpj: '123.456.789-10',
      civil_state: 'solteiro',
      profession: 'Desenvolvedor',
      phone: '(11) 9 1234-5678',
      birth_date: '15/03/1990',
      company_name: '  Empresa Teste  ',
      accept_use_terms: [],
    };

    it('should transform CPF data correctly', () => {
      const result = transformPersonalDataForAPI(
        mockValues,
        'test@example.com'
      );

      expect(result).toEqual({
        name: 'João Silva',
        cpf_cnpj: '12345678910',
        civil_state: 'solteiro',
        profession: 'Desenvolvedor',
        phone: '11912345678',
        birth_date: '1990-03-15',
        email: 'test@example.com',
        cnpj: false,
        accept_use_terms: [],
      });
    });

    it('should transform CNPJ data correctly with company name', () => {
      const cnpjValues = {
        ...mockValues,
        cpf_cnpj: '12.345.678/0001-90',
      };

      const result = transformPersonalDataForAPI(
        cnpjValues,
        'test@example.com'
      );

      expect(result).toEqual({
        name: 'João Silva',
        cpf_cnpj: '12345678000190',
        civil_state: 'solteiro',
        profession: 'Desenvolvedor',
        phone: '11912345678',
        birth_date: '1990-03-15',
        email: 'test@example.com',
        cnpj: true,
        company_name: 'Empresa Teste',
        accept_use_terms: [],
      });
    });

    it('should not include company_name for CNPJ when empty', () => {
      const cnpjValues = {
        ...mockValues,
        cpf_cnpj: '12.345.678/0001-90',
        company_name: '   ',
      };

      const result = transformPersonalDataForAPI(
        cnpjValues,
        'test@example.com'
      );

      expect(result).not.toHaveProperty('company_name');
    });
  });
});
