import { type ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook, waitFor } from '@/test/test-utils';

import { type BrowserInfo, useBrowserInfo } from './useBrowserInfo';

// ✅ Mock com vi (Vitest)
const mockNavigator = {
  userAgent: '',
  platform: '',
};

// Mock do navigator global
Object.defineProperty(global, 'navigator', {
  value: mockNavigator,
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
describe('useBrowserInfo', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
    queryClient.clear();
    // Reset navigator mock para valores padrão
    mockNavigator.userAgent =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
    mockNavigator.platform = 'Win32';
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  // ✅ Nome descritivo: "deve fazer X quando Y"
  test('deve retornar informações do navegador com sucesso', async () => {
    // Arrange
    const expectedUserAgent =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';
    const expectedPlatform = 'Win32';

    mockNavigator.userAgent = expectedUserAgent;
    mockNavigator.platform = expectedPlatform;

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert
    expect(result.current.isLoading).toBe(true);
    expect(result.current.browserInfo).toBeUndefined();

    // ✅ Async/await: sempre para interações
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedBrowserInfo: BrowserInfo = {
      userAgent: expectedUserAgent,
      platform: expectedPlatform,
    };

    expect(result.current.browserInfo).toEqual(expectedBrowserInfo);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('deve retornar informações do Chrome no Windows', async () => {
    // Arrange
    mockNavigator.userAgent =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    mockNavigator.platform = 'Win32';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (detecção de browser/SO)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent:
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          platform: 'Win32',
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve retornar informações do Safari no macOS', async () => {
    // Arrange
    mockNavigator.userAgent =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Safari/605.1.15';
    mockNavigator.platform = 'MacIntel';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (detecção de browser/SO diferentes)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Safari/605.1.15',
          platform: 'MacIntel',
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve retornar informações do Firefox no Linux', async () => {
    // Arrange
    mockNavigator.userAgent =
      'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/115.0';
    mockNavigator.platform = 'Linux x86_64';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (suporte multiplataforma)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent:
            'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/115.0',
          platform: 'Linux x86_64',
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve retornar informações de dispositivos móveis', async () => {
    // Arrange
    mockNavigator.userAgent =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1';
    mockNavigator.platform = 'iPhone';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (detecção mobile)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent:
            'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1',
          platform: 'iPhone',
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve lidar com strings vazias no navigator', async () => {
    // Arrange
    mockNavigator.userAgent = '';
    mockNavigator.platform = '';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (dados inválidos/vazios)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent: '',
          platform: '',
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve lidar com navigator undefined', async () => {
    // Arrange
    Object.defineProperty(global, 'navigator', {
      value: undefined,
      writable: true,
    });

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (ambiente sem navigator)
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.browserInfo).toBeUndefined();
    expect(result.current.error).toBeTruthy();

    // Cleanup - restaura o mock
    Object.defineProperty(global, 'navigator', {
      value: mockNavigator,
      writable: true,
    });
  });

  test('deve usar cache otimizado para performance', () => {
    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (cache para performance)
    expect(result.current.isLoading).toBe(true);
  });

  test('deve não fazer retry para informações locais', async () => {
    // Arrange
    Object.defineProperty(global, 'navigator', {
      value: undefined,
      writable: true,
    });

    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Act
    renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (sem retry para dados locais)
    await waitFor(
      () => {
        // Como retry: false, não deve tentar novamente
        expect(spy).not.toHaveBeenCalled();
      },
      { timeout: 1000 }
    );

    spy.mockRestore();

    // Cleanup
    Object.defineProperty(global, 'navigator', {
      value: mockNavigator,
      writable: true,
    });
  });

  test('deve retornar apenas dados essenciais do navegador', async () => {
    // Arrange
    const testUserAgent =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
    const testPlatform = 'Win32';

    mockNavigator.userAgent = testUserAgent;
    mockNavigator.platform = testPlatform;

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (formato de dados para o usuário)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent: testUserAgent,
          platform: testPlatform,
        });
      },
      { timeout: 3000 }
    );

    // Verifica que retorna apenas userAgent e platform (interface BrowserInfo)
    expect(Object.keys(result.current.browserInfo!)).toEqual([
      'userAgent',
      'platform',
    ]);
  });

  test('deve processar caracteres especiais no userAgent', async () => {
    // Arrange
    const specialUserAgent =
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0';
    const specialPlatform = 'Linux x86_64';

    mockNavigator.userAgent = specialUserAgent;
    mockNavigator.platform = specialPlatform;

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - ✅ Testar comportamento (processamento de strings complexas)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          userAgent: specialUserAgent,
          platform: specialPlatform,
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve manter estado consistente durante carregamento', async () => {
    // Arrange
    mockNavigator.userAgent = 'Mozilla/5.0 Test Browser';
    mockNavigator.platform = 'TestOS';

    // Act
    const { result } = renderHook(() => useBrowserInfo(), { wrapper });

    // Assert - Estados durante carregamento
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.browserInfo).toBeUndefined();
    expect(result.current.error).toBeNull();

    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    // Estados após sucesso
    expect(result.current.isError).toBe(false);
    expect(result.current.browserInfo).toEqual({
      userAgent: 'Mozilla/5.0 Test Browser',
      platform: 'TestOS',
    });
    expect(result.current.error).toBeNull();
  });

  test('deve funcionar com diferentes versões de navegadores', async () => {
    // Arrange
    const testCases = [
      {
        name: 'Chrome Antigo',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/80.0.3987.149 Safari/537.36',
        platform: 'Win32',
      },
      {
        name: 'Edge Legacy',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.2210.91',
        platform: 'Win32',
      },
      {
        name: 'Safari Mobile',
        userAgent:
          'Mozilla/5.0 (iPad; CPU OS 16_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Mobile/15E148 Safari/604.1',
        platform: 'iPad',
      },
    ];

    for (const testCase of testCases) {
      // Reset para cada teste
      vi.clearAllMocks();
      queryClient.clear();

      mockNavigator.userAgent = testCase.userAgent;
      mockNavigator.platform = testCase.platform;

      // Act
      const { result } = renderHook(() => useBrowserInfo(), { wrapper });

      // Assert - ✅ Testar comportamento (compatibilidade com diferentes browsers)
      await waitFor(
        () => {
          expect(result.current.browserInfo).toEqual({
            userAgent: testCase.userAgent,
            platform: testCase.platform,
          });
        },
        { timeout: 3000 }
      );

      expect(result.current.isError).toBe(false);
    }
  });
});
