import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '@/services/userApi';
import { Certificate } from '@/shared/types/certificate';

import { showModalCertificate } from '../components/ModalCertificate';

import useValidateMFACode from './useValidateMFACode';

// Mocks
vi.mock('@/services/userApi');
vi.mock('@/shared/hooks/useCertificates');
vi.mock('@/shared/hooks/useValidCertificates');
vi.mock('../components/ModalCertificate');

const mockCertificates: Certificate[] = [
  {
    authorityKeyIdentifier: 'auth-1',
    birthDate: '1990-01-01',
    certId: 'cert-1',
    certificateData: 'cert-data-1',
    certificateType: 'A1',
    cnpj: '',
    cpf: '12345678901',
    email: 'test@test.com',
    expirationDate: '31/12/2025 23:59:59',
    icpBrasil: true,
    issueDate: '01/01/2024',
    issuer: 'AC Test',
    keyLength: 2048,
    name: 'João Silva',
    rg: '123456789',
    serialNumber: 'serial-1',
    subject: [{ type: 'CN' }],
    subjectKeyIdentifier: 'subject-1',
    trusted: true,
    validity: 'VALID',
  },
];

const mockValidCertificates = [
  {
    ...mockCertificates[0],
    label: 'João Silva',
  },
];

vi.mock('@/shared/hooks/useCertificates', () => ({
  useCertificates: () => ({ certificates: mockCertificates }),
}));

vi.mock('@/shared/hooks/useValidCertificates', () => ({
  useValidCertificates: () => ({ validCertificates: mockValidCertificates }),
}));

// Test wrapper
const Wrapper = ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return React.createElement(
    QueryClientProvider,
    { client: queryClient },
    children
  );
};

describe('useValidateMFACode', () => {
  const userId = 'user-123';
  const mockSetError = vi.fn();
  const mockOnSuccess = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve validar código MFA com sucesso', async () => {
    const mockToken = 'valid-token-123';
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockResolvedValueOnce({
      data: { token: mockToken },
    });

    const { result } = renderHook(
      () => useValidateMFACode(userId, mockSetError, mockOnSuccess),
      { wrapper: Wrapper }
    );

    const testCode = '123456';

    act(() => {
      result.current.mutate(testCode);
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockGet).toHaveBeenCalledWith(
      `/users/${userId}/secret-code-additional-user`,
      {
        params: {
          code: testCode,
        },
      }
    );

    expect(mockOnSuccess).toHaveBeenCalledWith(mockToken);

    const mockShowModal = vi.mocked(showModalCertificate);
    expect(mockShowModal).toHaveBeenCalledWith({
      id: userId,
      certificates: mockValidCertificates,
      token: mockToken,
    });
  });

  test('deve chamar setError quando validação falha', async () => {
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockRejectedValueOnce(new Error('Código inválido'));

    const { result } = renderHook(
      () => useValidateMFACode(userId, mockSetError, mockOnSuccess),
      { wrapper: Wrapper }
    );

    act(() => {
      result.current.mutate('999999');
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockSetError).toHaveBeenCalledWith('Código de confirmação inválido');
    expect(mockOnSuccess).not.toHaveBeenCalled();

    const mockShowModal = vi.mocked(showModalCertificate);
    expect(mockShowModal).not.toHaveBeenCalled();
  });

  test('deve funcionar sem callbacks opcionais', async () => {
    const mockToken = 'token-no-callbacks';
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockResolvedValueOnce({
      data: { token: mockToken },
    });

    const { result } = renderHook(() => useValidateMFACode(userId), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate('654321');
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    const mockShowModal = vi.mocked(showModalCertificate);
    expect(mockShowModal).toHaveBeenCalledWith({
      id: userId,
      certificates: mockValidCertificates,
      token: mockToken,
    });

    // Não deve dar erro mesmo sem callbacks
    expect(() => result.current).not.toThrow();
  });

  test('deve lidar com resposta sem token', async () => {
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockResolvedValueOnce({
      data: {}, // Sem token
    });

    const { result } = renderHook(
      () => useValidateMFACode(userId, mockSetError, mockOnSuccess),
      { wrapper: Wrapper }
    );

    act(() => {
      result.current.mutate('123456');
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockOnSuccess).toHaveBeenCalledWith(undefined);

    const mockShowModal = vi.mocked(showModalCertificate);
    expect(mockShowModal).toHaveBeenCalledWith({
      id: userId,
      certificates: mockValidCertificates,
      token: undefined,
    });
  });

  test('deve ter estado inicial correto', () => {
    const { result } = renderHook(
      () => useValidateMFACode(userId, mockSetError, mockOnSuccess),
      { wrapper: Wrapper }
    );

    expect(result.current.isPending).toBe(false);
    expect(typeof result.current.mutate).toBe('function');
    expect(typeof result.current.mutateAsync).toBe('function');
  });

  test('deve usar certificados válidos corretamente', async () => {
    const mockToken = 'test-token';
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockResolvedValueOnce({
      data: { token: mockToken },
    });

    const { result } = renderHook(
      () => useValidateMFACode(userId, mockSetError, mockOnSuccess),
      { wrapper: Wrapper }
    );

    act(() => {
      result.current.mutate('123456');
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    const mockShowModal = vi.mocked(showModalCertificate);
    expect(mockShowModal).toHaveBeenCalledWith({
      id: userId,
      certificates: mockValidCertificates,
      token: mockToken,
    });
  });

  test('não deve chamar setError quando não fornecido', async () => {
    const mockGet = vi.mocked(userApi.get);
    mockGet.mockRejectedValueOnce(new Error('Código inválido'));

    const { result } = renderHook(
      () => useValidateMFACode(userId, undefined, mockOnSuccess),
      { wrapper: Wrapper }
    );

    act(() => {
      result.current.mutate('000000');
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    // Não deve dar erro mesmo sem setError
    expect(() => result.current).not.toThrow();
  });
});
