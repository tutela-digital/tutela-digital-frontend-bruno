import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Certificate } from '@/features/Register/types';
import userApi from '@/services/userApi';

import { useCertificateSelection } from './useCertificateSelection';

// Mocks
vi.mock('@/services/userApi');
vi.mock('@/shared/hooks/use-toast');
vi.mock('@/features/Register/hooks/useSelectCertificate');

const mockToast = vi.fn();
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast }),
}));

const mockFormatExpirationDate = vi.fn((date: string) => `Formatado: ${date}`);
const mockIsCertificateValid = vi.fn(() => true);
const mockSortCertificates = vi.fn((certs: Certificate[]) => certs);

vi.mock('@/features/Register/hooks/useSelectCertificate', () => ({
  useSelectCertificate: () => ({
    formatExpirationDate: mockFormatExpirationDate,
    isCertificateValid: mockIsCertificateValid,
    sortCertificates: mockSortCertificates,
  }),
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

// Mock certificate
const mockCertificate: Certificate = {
  label: 'João Silva',
  certificateData: 'mock-cert-data',
  expirationDate: '31/12/2025 23:59:59',
  validity: 'VALID',
};

const defaultProps = {
  id: 'user-123',
  token: 'mock-token',
  onSuccess: vi.fn(),
};

describe('useCertificateSelection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve inicializar com estado correto', () => {
    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    expect(result.current.selectedCertificate).toBeNull();
    expect(result.current.isPending).toBe(false);
    expect(typeof result.current.setSelectedCertificate).toBe('function');
    expect(typeof result.current.formatExpirationDate).toBe('function');
    expect(typeof result.current.isCertificateValid).toBe('function');
    expect(typeof result.current.sortCertificates).toBe('function');
    expect(typeof result.current.handleSelect).toBe('function');
  });

  test('deve definir certificado selecionado', () => {
    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.setSelectedCertificate(mockCertificate);
    });

    expect(result.current.selectedCertificate).toEqual(mockCertificate);
  });

  test('deve retornar funções do useSelectCertificate', () => {
    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    expect(result.current.formatExpirationDate).toBe(mockFormatExpirationDate);
    expect(result.current.isCertificateValid).toBe(mockIsCertificateValid);
    expect(result.current.sortCertificates).toBe(mockSortCertificates);
  });

  test('deve enviar certificado ao selecionar com sucesso', async () => {
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockResolvedValueOnce({
      data: { token: 'new-token' },
    });

    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    // Selecionar certificado
    act(() => {
      result.current.setSelectedCertificate(mockCertificate);
    });

    // Executar seleção
    act(() => {
      result.current.handleSelect();
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockPost).toHaveBeenCalledWith(
      '/users/user-123/operational-certificates',
      null,
      {
        headers: {
          'X-Client-Cert': encodeURIComponent(mockCertificate.certificateData),
          Authorization: 'Bearer mock-token',
          'Content-Type': '*/*',
        },
      }
    );

    expect(defaultProps.onSuccess).toHaveBeenCalled();
  });

  test('deve mostrar toast de erro quando falha', async () => {
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockRejectedValueOnce(new Error('Erro na API'));

    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    // Selecionar certificado
    act(() => {
      result.current.setSelectedCertificate(mockCertificate);
    });

    // Executar seleção
    act(() => {
      result.current.handleSelect();
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Erro ao carregar certificado',
      description: 'Tente novamente mais tarde',
      variant: 'destructive',
    });

    expect(defaultProps.onSuccess).not.toHaveBeenCalled();
  });

  test('não deve executar quando não há certificado selecionado', () => {
    const mockPost = vi.mocked(userApi.post);

    const { result } = renderHook(() => useCertificateSelection(defaultProps), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.handleSelect();
    });

    expect(mockPost).not.toHaveBeenCalled();
    expect(defaultProps.onSuccess).not.toHaveBeenCalled();
  });

  test('deve funcionar sem token', async () => {
    const propsWithoutToken = {
      ...defaultProps,
      token: undefined,
    };

    const mockPost = vi.mocked(userApi.post);
    mockPost.mockResolvedValueOnce({
      data: { token: 'new-token' },
    });

    const { result } = renderHook(
      () => useCertificateSelection(propsWithoutToken),
      {
        wrapper: Wrapper,
      }
    );

    act(() => {
      result.current.setSelectedCertificate(mockCertificate);
    });

    act(() => {
      result.current.handleSelect();
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockPost).toHaveBeenCalledWith(
      '/users/user-123/operational-certificates',
      null,
      {
        headers: {
          'X-Client-Cert': encodeURIComponent(mockCertificate.certificateData),
          Authorization: 'Bearer undefined',
          'Content-Type': '*/*',
        },
      }
    );
  });
});
