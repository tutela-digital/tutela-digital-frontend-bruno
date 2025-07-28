import { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '@/services/userApi';
import { renderHook, waitFor } from '@/test/test-utils';

import useTerms from './useTerms';

// Mock dependencies
vi.mock('@/services/userApi');

// Test constants
const MOCK_TERMS = { id: 'terms_1', content: 'These are the terms.' };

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

describe('useTerms', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  test('deve buscar e retornar os termos com sucesso', async () => {
    // Arrange
    const mockedGet = vi
      .mocked(userApi.get)
      .mockResolvedValue({ data: MOCK_TERMS });
    const { result } = renderHook(() => useTerms(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(MOCK_TERMS);
    expect(mockedGet).toHaveBeenCalledWith('/use-terms/user-register');
  });

  test('deve lidar com erros da API ao buscar os termos', async () => {
    // Arrange
    const error = new Error('Failed to fetch terms');
    vi.mocked(userApi.get).mockRejectedValue(error);
    const { result } = renderHook(() => useTerms(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual(error);
  });
});
