import { beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook } from '@/test/test-utils';

import { Certificate } from '../types';

import { useSelectCertificate } from './useSelectCertificate';

// Test constants - usando datas futuras para testes
const VALID_CERT: Certificate = {
  expirationDate: '20/01/2026 00:00:00',
  validity: 'VALID',
  label: 'Certificado Válido',
  certificateData: 'data-valida',
};
const EXPIRED_CERT: Certificate = {
  expirationDate: '10/01/2020 00:00:00',
  validity: 'VALID',
  label: 'Certificado Expirado',
  certificateData: 'data-expirada',
};
const INVALID_CERT: Certificate = {
  expirationDate: '20/01/2026 00:00:00',
  validity: 'INVALID',
  label: 'Certificado Inválido',
  certificateData: 'data-invalida',
};

describe('useSelectCertificate', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('formatExpirationDate', () => {
    test('deve formatar a data de expiração corretamente', () => {
      // Arrange
      const { result } = renderHook(() => useSelectCertificate());

      // Act & Assert
      expect(result.current.formatExpirationDate('25/12/2023 10:30:00')).toBe(
        '25 de dezembro de 2023'
      );
      expect(result.current.formatExpirationDate('01/01/2024 00:00:00')).toBe(
        '01 de janeiro de 2024'
      );
    });
  });

  describe('isCertificateValid', () => {
    test('deve validar certificados corretamente', () => {
      // Arrange
      const { result } = renderHook(() => useSelectCertificate());

      // Act & Assert
      expect(result.current.isCertificateValid(VALID_CERT)).toBe(true);
      expect(result.current.isCertificateValid(EXPIRED_CERT)).toBe(false);
      expect(result.current.isCertificateValid(INVALID_CERT)).toBe(false);
    });
  });

  describe('sortCertificates', () => {
    test('deve ordenar certificados válidos antes dos inválidos', () => {
      // Arrange
      const { result } = renderHook(() => useSelectCertificate());
      const certificates: Certificate[] = [
        EXPIRED_CERT,
        VALID_CERT,
        INVALID_CERT,
      ];

      // Act
      const sorted = result.current.sortCertificates(certificates);

      // Assert - O primeiro deve ser o certificado válido
      expect(sorted[0]).toEqual(VALID_CERT);
      // Os outros dois podem estar em qualquer ordem (ambos são inválidos)
      expect(sorted.slice(1)).toContain(EXPIRED_CERT);
      expect(sorted.slice(1)).toContain(INVALID_CERT);
    });

    test('deve lidar com array vazio', () => {
      // Arrange
      const { result } = renderHook(() => useSelectCertificate());

      // Act & Assert
      expect(result.current.sortCertificates([])).toEqual([]);
    });
  });
});
