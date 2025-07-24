import { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import paymentApi from '@/services/paymentApi';
import { renderHook, waitFor } from '@/test/test-utils';

import useGetPlans from './useGetPlans';
import useWizard from './useWizard';

// Mock dependencies
vi.mock('@/services/paymentApi');
vi.mock('./useWizard');
vi.mock('react-router-dom', async importOriginal => {
  const actual = await importOriginal<typeof import('react-router-dom')>();
  return {
    ...actual,
    useSearchParams: vi.fn(),
  };
});

// Test constants
const MOCK_PLANS = [{ id: 'plan_1', name: 'Basic Plan', price: 1000 }];
const MOCK_USER_ID = 'user-123';
const MOCK_TEST_PARAM = 'testenossodecadadia=abcdopele';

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

describe('useGetPlans', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
    // Setup default mocks
    vi.mocked(useWizard).mockReturnValue(MOCK_USER_ID);
    vi.mocked(useSearchParams).mockReturnValue([
      new URLSearchParams(),
      vi.fn(),
    ]);
  });

  test('deve buscar e retornar os planos com sucesso', async () => {
    // Arrange
    const mockedGet = vi
      .mocked(paymentApi.get)
      .mockResolvedValue({ data: MOCK_PLANS });
    const { result } = renderHook(() => useGetPlans(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(MOCK_PLANS);
    expect(mockedGet).toHaveBeenCalledWith('/plans', expect.any(Object));
  });

  test('deve lidar com erros da API ao buscar planos', async () => {
    // Arrange
    const error = new Error('Failed to fetch plans');
    vi.mocked(paymentApi.get).mockRejectedValue(error);
    const { result } = renderHook(() => useGetPlans(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual(error);
  });

  test('deve incluir o parâmetro de teste na URL quando presente', async () => {
    // Arrange
    vi.mocked(useSearchParams).mockReturnValue([
      new URLSearchParams(MOCK_TEST_PARAM),
      vi.fn(),
    ]);
    const mockedGet = vi
      .mocked(paymentApi.get)
      .mockResolvedValue({ data: MOCK_PLANS });
    const { result } = renderHook(() => useGetPlans(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockedGet).toHaveBeenCalledWith(
      `/plans?${MOCK_TEST_PARAM}`,
      expect.any(Object)
    );
  });

  test('deve chamar a API com os headers corretos', async () => {
    // Arrange
    const mockedGet = vi
      .mocked(paymentApi.get)
      .mockResolvedValue({ data: MOCK_PLANS });
    const { result } = renderHook(() => useGetPlans(), { wrapper });

    // Act & Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockedGet).toHaveBeenCalledWith('/plans', {
      headers: {
        Authorization: 'jwt-from-the-temporary-login',
        'user-id': MOCK_USER_ID,
      },
    });
  });
});
