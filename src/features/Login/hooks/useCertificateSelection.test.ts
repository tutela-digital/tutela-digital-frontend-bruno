import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';

import { Certificate } from '@/shared/types/certificate';

import { useCertificateSelection } from './useCertificateSelection';

const baseCert: Partial<Certificate> = {
  authorityKeyIdentifier: '',
  birthDate: '',
  certId: '',
  certificateData: '',
  certificateType: '',
  cnpj: '',
  cpf: '',
  email: '',
  icpBrasil: true,
  issueDate: '',
  issuer: '',
  keyLength: 2048,
  name: '',
  rg: '',
  serialNumber: '',
  subject: [],
  subjectKeyIdentifier: '',
  trusted: true,
};

const validCert: Certificate = {
  ...baseCert,
  name: 'Certificado Válido',
  expirationDate: '06/08/2026',
  validity: 'VALID',
} as Certificate;

const expiredCert: Certificate = {
  ...baseCert,
  name: 'Certificado Expirado',
  expirationDate: '06/08/2024',
  validity: 'VALID',
} as Certificate;

const invalidCert: Certificate = {
  ...baseCert,
  name: 'Certificado Inválido',
  expirationDate: '06/08/2026',
  validity: 'INVALID',
} as Certificate;

describe('useCertificateSelection', () => {
  beforeEach(() => {
    // Limpa mocks/globals se necessário
  });

  test('deve formatar a data de expiração corretamente', () => {
    const { result } = renderHook(() => useCertificateSelection());
    expect(result.current.formatExpirationDate('06/08/2026')).toBe(
      '06 de agosto de 2026'
    );
  });

  test('deve considerar certificado válido se data futura e validade VALID', () => {
    const { result } = renderHook(() => useCertificateSelection());
    expect(result.current.isCertificateValid(validCert)).toBe(true);
  });

  test('deve considerar certificado inválido se data expirada', () => {
    const { result } = renderHook(() => useCertificateSelection());
    expect(result.current.isCertificateValid(expiredCert)).toBe(false);
  });

  test('deve considerar certificado inválido se validade for INVALID', () => {
    const { result } = renderHook(() => useCertificateSelection());
    expect(result.current.isCertificateValid(invalidCert)).toBe(false);
  });

  test('deve selecionar certificado válido', () => {
    const { result } = renderHook(() => useCertificateSelection());
    act(() => {
      result.current.handleCertificateSelection(validCert);
    });
    expect(result.current.selectedCertificate).toEqual(validCert);
  });

  test('não deve selecionar certificado inválido', () => {
    const { result } = renderHook(() => useCertificateSelection());
    act(() => {
      result.current.handleCertificateSelection(expiredCert);
    });
    expect(result.current.selectedCertificate).toBeNull();
    act(() => {
      result.current.handleCertificateSelection(invalidCert);
    });
    expect(result.current.selectedCertificate).toBeNull();
  });
});
