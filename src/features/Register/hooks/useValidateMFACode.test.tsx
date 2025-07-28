import { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import userApi from '../../../services/userApi';

import useAuth from './useAuth';
import useValidateMFACode from './useValidateMFACode';

// Mock dependencies
vi.mock('@/services/userApi');
vi.mock('./useAuth');

// Test constants
const MOCK_INPUT_TOKEN = 'mock-input-token-12345';
const MOCK_RESPONSE_TOKEN = 'mock-response-token-67890';
const MOCK_MFA_CODE = '123456';
const MOCK_ERROR_MESSAGE = 'Código de confirmação inválido';

describe('useValidateMFACode', () => {
  let queryClient: QueryClient;
  const mockSetToken = vi.fn();
  const mockSetError = vi.fn();
  const mockOnSuccess = vi.fn();

  // Wrapper component for QueryClient
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  beforeEach(() => {
    vi.clearAllMocks();

    // Create fresh QueryClient for each test
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
          gcTime: 0,
        },
        mutations: {
          retry: false,
        },
      },
    });

    // Mock useAuth store selector
    vi.mocked(useAuth).mockImplementation(selector => {
      const store = {
        setToken: mockSetToken,
        token: undefined,
        user_id: undefined,
        logout: vi.fn(),
      };
      return selector ? selector(store) : store;
    });
  });

  test('deve validar código MFA com sucesso e chamar callbacks', async () => {
    // Arrange
    const mockApiResponse = {
      data: { token: MOCK_RESPONSE_TOKEN },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(userApi.get).toHaveBeenCalledWith('/users/secret-code', {
      params: {
        code: MOCK_MFA_CODE,
      },
      headers: {
        Authorization: `Bearer ${MOCK_INPUT_TOKEN}`,
      },
    });

    expect(mockSetToken).toHaveBeenCalledWith(MOCK_RESPONSE_TOKEN);
    expect(mockOnSuccess).toHaveBeenCalledWith(MOCK_RESPONSE_TOKEN);
    expect(mockSetError).not.toHaveBeenCalled();
  });

  test('deve funcionar sem callbacks opcionais', async () => {
    // Arrange
    const mockApiResponse = {
      data: { token: MOCK_RESPONSE_TOKEN },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(() => useValidateMFACode(MOCK_INPUT_TOKEN), {
      wrapper,
    });

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockSetToken).toHaveBeenCalledWith(MOCK_RESPONSE_TOKEN);
    expect(mockSetError).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  test('deve lançar erro quando token não está presente na resposta', async () => {
    // Arrange
    const mockApiResponse = {
      data: {}, // Resposta sem token
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockSetError).toHaveBeenCalledWith(MOCK_ERROR_MESSAGE);
    expect(mockSetToken).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  test('deve lidar com erro da API e chamar setError', async () => {
    // Arrange
    const apiError = new Error('API Error');
    vi.mocked(userApi.get).mockRejectedValue(apiError);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockSetError).toHaveBeenCalledWith(MOCK_ERROR_MESSAGE);
    expect(mockSetToken).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  test('deve lidar com erro da API sem callback setError', async () => {
    // Arrange
    const apiError = new Error('API Error');
    vi.mocked(userApi.get).mockRejectedValue(apiError);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, undefined, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockSetError).not.toHaveBeenCalled();
    expect(mockSetToken).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  test('deve usar o token correto no header Authorization', async () => {
    // Arrange
    const customToken = 'custom-auth-token-999';
    const mockApiResponse = {
      data: { token: MOCK_RESPONSE_TOKEN },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(customToken, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(userApi.get).toHaveBeenCalledWith('/users/secret-code', {
      params: {
        code: MOCK_MFA_CODE,
      },
      headers: {
        Authorization: `Bearer ${customToken}`,
      },
    });
  });

  test('deve retornar dados corretos na mutation', async () => {
    // Arrange
    const mockApiResponse = {
      data: { token: MOCK_RESPONSE_TOKEN },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data).toEqual({ token: MOCK_RESPONSE_TOKEN });
    });
  });

  test('deve definir estado de loading corretamente', async () => {
    // Arrange
    let resolvePromise: (value: { data: { token: string } }) => void;
    const mockPromise = new Promise<{ data: { token: string } }>(resolve => {
      resolvePromise = resolve;
    });
    vi.mocked(userApi.get).mockReturnValue(mockPromise);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert - Loading state
    await waitFor(() => expect(result.current.isPending).toBe(true));

    // Resolve promise
    resolvePromise!({ data: { token: MOCK_RESPONSE_TOKEN } });

    // Assert - Success state
    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
      expect(result.current.isSuccess).toBe(true);
    });
  });

  test('deve validar código com diferentes formatos', async () => {
    // Arrange
    const differentCodes = ['000000', '999999', 'ABC123'];
    const mockApiResponse = {
      data: { token: MOCK_RESPONSE_TOKEN },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    for (const code of differentCodes) {
      const { result } = renderHook(
        () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
        { wrapper }
      );

      // Act
      result.current.mutate(code);

      // Assert
      await waitFor(() => expect(result.current.isSuccess).toBe(true));

      expect(userApi.get).toHaveBeenCalledWith('/users/secret-code', {
        params: {
          code,
        },
        headers: {
          Authorization: `Bearer ${MOCK_INPUT_TOKEN}`,
        },
      });

      // Clear mocks for next iteration
      vi.clearAllMocks();
      vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);
    }
  });

  test('deve lidar com resposta da API com token null', async () => {
    // Arrange
    const mockApiResponse = {
      data: { token: null },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockSetError).toHaveBeenCalledWith(MOCK_ERROR_MESSAGE);
    expect(mockSetToken).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });

  test('deve lidar com resposta da API com token undefined', async () => {
    // Arrange
    const mockApiResponse = {
      data: { token: undefined },
    };
    vi.mocked(userApi.get).mockResolvedValue(mockApiResponse);

    const { result } = renderHook(
      () => useValidateMFACode(MOCK_INPUT_TOKEN, mockSetError, mockOnSuccess),
      { wrapper }
    );

    // Act
    result.current.mutate(MOCK_MFA_CODE);

    // Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(mockSetError).toHaveBeenCalledWith(MOCK_ERROR_MESSAGE);
    expect(mockSetToken).not.toHaveBeenCalled();
    expect(mockOnSuccess).not.toHaveBeenCalled();
  });
});
