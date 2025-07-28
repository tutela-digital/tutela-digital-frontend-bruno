import { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';
import { renderHook, waitFor } from '@/test/test-utils';

import useSendCode from './useSendCode';

// Mock dependencies
vi.mock('@/services/userApi');
vi.mock('@/shared/hooks/use-toast');

// Test constants
const MOCK_TOKEN = 'mock-token';
const SEND_TYPE_EMAIL = 'EMAIL';
const SEND_TYPE_SMS = 'SMS';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('useSendCode', () => {
  const mockToast = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    vi.mocked(useToast).mockReturnValue({
      toast: mockToast,
      dismiss: vi.fn(),
      toasts: [],
    });
  });

  test('deve enviar o código com sucesso e exibir toast de sucesso', async () => {
    // Arrange
    const mockedPost = vi.mocked(userApi.post).mockResolvedValue({ data: {} });
    const { result } = renderHook(() => useSendCode(MOCK_TOKEN), { wrapper });

    // Act
    result.current.mutate(SEND_TYPE_EMAIL);

    // Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockedPost).toHaveBeenCalledWith(
      '/users/secret-code',
      { sendType: SEND_TYPE_EMAIL },
      {
        params: { sendType: SEND_TYPE_EMAIL },
        headers: {
          Authorization: `Bearer ${MOCK_TOKEN}`,
        },
      }
    );
    expect(mockToast).toHaveBeenCalledWith({
      title: 'Código enviado',
      description: 'O código foi enviado com sucesso.',
      variant: 'success',
    });
  });

  test('deve lidar com erro ao enviar o código e exibir toast de erro', async () => {
    // Arrange
    const error = new Error('Failed to send code');
    vi.mocked(userApi.post).mockRejectedValue(error);
    const { result } = renderHook(() => useSendCode(MOCK_TOKEN), { wrapper });

    // Act
    result.current.mutate(SEND_TYPE_SMS);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Erro ao enviar código',
      description: 'Não foi possível enviar o código. Tente novamente.',
      variant: 'destructive',
    });
  });
});
