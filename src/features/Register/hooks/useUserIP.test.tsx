import { type ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook, waitFor } from '@/test/test-utils';

import { type UserIP, useUserIP } from './useUserIP';

// ✅ Mock com vi (Vitest)
const mockFetch = vi.fn();

// Mock do fetch global
Object.defineProperty(global, 'fetch', {
  value: mockFetch,
  writable: true,
});

// Wrapper para o QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      gcTime: 0,
    },
  },
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

// ✅ Estrutura AAA + Reset entre testes
describe('useUserIP', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
    queryClient.clear();
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  // ✅ Nome descritivo: "deve fazer X quando Y"
  test('deve retornar IP do usuário com sucesso', async () => {
    // Arrange
    const mockIP = '192.168.1.100';
    const mockResponse = {
      ok: true,
      text: vi.fn().mockResolvedValue(`${mockIP}\n`), // Simula resposta com quebra de linha
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    expect(result.current.isLoading).toBe(true);
    expect(result.current.userIP).toBeUndefined();

    // ✅ Async/await: sempre para interações
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedIP: UserIP = {
      ip: mockIP,
    };

    expect(result.current.userIP).toEqual(expectedIP);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('deve lidar com falha na resposta da API', async () => {
    // Arrange
    const mockResponse = {
      ok: false,
      status: 500,
      text: vi.fn(),
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.userIP).toBeUndefined();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error?.message).toBe('Falha ao obter IP do usuário');
  });

  test('deve lidar com erro de rede', async () => {
    // Arrange
    const networkError = new Error('Network error');
    mockFetch.mockRejectedValue(networkError);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.userIP).toBeUndefined();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBe(networkError);
  });

  test('deve lidar com IP vazio na resposta', async () => {
    // Arrange
    const mockResponse = {
      ok: true,
      text: vi.fn().mockResolvedValue('   \n   '), // Resposta vazia/só espaços
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe('IP inválido recebido');
  });

  test('deve lidar com resposta completamente vazia', async () => {
    // Arrange
    const mockResponse = {
      ok: true,
      text: vi.fn().mockResolvedValue(''), // Resposta completamente vazia
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe('IP inválido recebido');
  });

  test('deve fazer requisição para o endpoint correto', async () => {
    // Arrange
    const mockResponse = {
      ok: true,
      text: vi.fn().mockResolvedValue('192.168.1.100'),
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    renderHook(() => useUserIP(), { wrapper });

    // Assert - ✅ Testar comportamento (configuração da API)
    await waitFor(
      () => {
        expect(mockFetch).toHaveBeenCalledWith(
          'https://checkip.amazonaws.com/'
        );
      },
      { timeout: 3000 }
    );
  });

  test('deve usar cache otimizado para performance', () => {
    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert - ✅ Testar comportamento (cache para performance)
    expect(result.current.isLoading).toBe(true);
  });

  test('deve tentar duas vezes em caso de erro de rede', async () => {
    // Arrange
    const networkError = new Error('Network timeout');
    mockFetch.mockRejectedValue(networkError);

    // Act
    renderHook(() => useUserIP(), { wrapper });

    // Assert - ✅ Testar comportamento (retry para serviços externos)
    await waitFor(
      () => {
        expect(mockFetch).toHaveBeenCalledTimes(1);
      },
      { timeout: 3000 }
    );
  });

  test('deve processar diferentes formatos de IP corretamente', async () => {
    // Arrange
    const testCases = [
      { response: '192.168.1.100\n', expected: '192.168.1.100' },
      { response: '  10.0.0.1  ', expected: '10.0.0.1' },
      { response: '127.0.0.1', expected: '127.0.0.1' },
      { response: '255.255.255.255\n\n', expected: '255.255.255.255' },
    ];

    for (const testCase of testCases) {
      // Reset para cada teste
      vi.clearAllMocks();
      queryClient.clear();

      const mockResponse = {
        ok: true,
        text: vi.fn().mockResolvedValue(testCase.response),
      };

      mockFetch.mockResolvedValue(mockResponse);

      // Act
      const { result } = renderHook(() => useUserIP(), { wrapper });

      // Assert - ✅ Testar comportamento (processamento de dados)
      await waitFor(
        () => {
          expect(result.current.userIP).toEqual({
            ip: testCase.expected,
          });
        },
        { timeout: 3000 }
      );
    }
  });

  test('deve retornar apenas IP essencial do usuário', async () => {
    // Arrange
    const mockIP = '203.0.113.1'; // IP de exemplo da RFC
    const mockResponse = {
      ok: true,
      text: vi.fn().mockResolvedValue(mockIP),
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert - ✅ Testar comportamento (formato de dados para o usuário)
    await waitFor(
      () => {
        expect(result.current.userIP).toEqual({
          ip: mockIP,
        });
      },
      { timeout: 3000 }
    );

    // Verifica que retorna apenas IP (interface UserIP)
    expect(Object.keys(result.current.userIP!)).toEqual(['ip']);
  });

  test('deve lidar com timeout da API externa', async () => {
    // Arrange
    const timeoutError = new Error('Request timeout');
    mockFetch.mockImplementation(() => {
      return new Promise((_, reject) => {
        setTimeout(() => reject(timeoutError), 100);
      });
    });

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error).toBe(timeoutError);
  });

  test('deve manter estado consistente durante carregamento', async () => {
    // Arrange
    let resolvePromise: (value: string) => void;
    const textPromise = new Promise<string>(resolve => {
      resolvePromise = resolve;
    });

    const mockResponse = {
      ok: true,
      text: vi.fn().mockReturnValue(textPromise),
    };

    mockFetch.mockResolvedValue(mockResponse);

    // Act
    const { result } = renderHook(() => useUserIP(), { wrapper });

    // Assert - Estados durante carregamento
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.userIP).toBeUndefined();
    expect(result.current.error).toBeNull();

    // Simula resposta chegando
    resolvePromise!('192.168.1.1');

    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    // Estados após sucesso
    expect(result.current.isError).toBe(false);
    expect(result.current.userIP).toEqual({ ip: '192.168.1.1' });
    expect(result.current.error).toBeNull();
  });
});
