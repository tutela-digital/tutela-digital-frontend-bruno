import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '@/services/userApi';

import useSendCodeWithoutToken from './useSendCodeWithoutToken';

// Mocks
vi.mock('@/services/userApi');
vi.mock('@/shared/hooks/use-toast');

const mockToast = vi.fn();
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast }),
}));

// Test wrapper
const Wrapper = ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return React.createElement(QueryClientProvider, { client: queryClient }, children);
};

describe('useSendCodeWithoutToken', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve enviar código SMS com sucesso', async () => {
    const mockResponse = { data: { message: 'Código enviado' } };
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useSendCodeWithoutToken(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate({
        sendType: 'SMS',
        id: 'user-123',
      });
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockPost).toHaveBeenCalledWith(
      '/users/user-123/secret-code-additional-user?sendType=SMS'
    );

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Código enviado',
      description: 'O código foi enviado com sucesso.',
      variant: 'success',
    });
  });

  test('deve mostrar toast de erro quando falha', async () => {
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockRejectedValueOnce(new Error('Erro na API'));

    const { result } = renderHook(() => useSendCodeWithoutToken(), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.mutate({
        sendType: 'SMS',
        id: 'user-456',
      });
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Erro ao enviar código',
      description: 'Não foi possível enviar o código. Tente novamente.',
      variant: 'destructive',
    });
  });

  test('deve fazer chamada API com parâmetros corretos', async () => {
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockResolvedValueOnce({ data: {} });

    const { result } = renderHook(() => useSendCodeWithoutToken(), {
      wrapper: Wrapper,
    });

    const testParams = {
      sendType: 'SMS' as const,
      id: 'test-user-789',
    };

    act(() => {
      result.current.mutate(testParams);
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(mockPost).toHaveBeenCalledWith(
      '/users/test-user-789/secret-code-additional-user?sendType=SMS'
    );
  });

  test('deve ter estado inicial correto', () => {
    const { result } = renderHook(() => useSendCodeWithoutToken(), {
      wrapper: Wrapper,
    });

    expect(result.current.isPending).toBe(false);
    expect(typeof result.current.mutate).toBe('function');
    expect(typeof result.current.mutateAsync).toBe('function');
  });

  test('deve retornar dados da resposta', async () => {
    const expectedData = { 
      message: 'Código enviado com sucesso',
      timestamp: '2025-01-01T00:00:00Z' 
    };
    const mockPost = vi.mocked(userApi.post);
    mockPost.mockResolvedValueOnce({ data: expectedData });

    const { result } = renderHook(() => useSendCodeWithoutToken(), {
      wrapper: Wrapper,
    });

    let responseData;
    act(() => {
      result.current.mutate(
        { sendType: 'SMS', id: 'user-123' },
        {
          onSuccess: (data) => {
            responseData = data;
          },
        }
      );
    });

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(responseData).toEqual(expectedData);
  });
});
