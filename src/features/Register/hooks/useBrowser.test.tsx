import { type ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { useToast } from '@/shared/hooks/use-toast';
import { renderHook, waitFor } from '@/test/test-utils';

import useBrowser, { type CompleteBrowserInfo } from './useBrowser';
import { useBrowserInfo } from './useBrowserInfo';
import { useUserIP } from './useUserIP';
import { useUserLocation } from './useUserLocation';

// ✅ Mock com vi (Vitest) - Mock dos hooks individuais
vi.mock('./useBrowserInfo', () => ({
  useBrowserInfo: vi.fn(),
}));

vi.mock('./useUserIP', () => ({
  useUserIP: vi.fn(),
}));

vi.mock('./useUserLocation', () => ({
  useUserLocation: vi.fn(),
}));

// Mock do hook de toast
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: vi.fn(() => ({
    toast: vi.fn(),
    dismiss: vi.fn(),
    toasts: [],
  })),
}));

const mockUseBrowserInfo = vi.mocked(useBrowserInfo);
const mockUseUserIP = vi.mocked(useUserIP);
const mockUseUserLocation = vi.mocked(useUserLocation);
const mockUseToast = vi.mocked(useToast);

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
describe('useBrowser', () => {
  const mockToast = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
    queryClient.clear();

    // Setup padrão dos mocks
    mockUseToast.mockReturnValue({
      toast: mockToast,
      dismiss: vi.fn(),
      toasts: [],
    });

    // Valores padrão para hooks funcionais
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: {
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        platform: 'Win32',
      },
      isLoading: false,
      isError: false,
      error: null,
    });

    mockUseUserIP.mockReturnValue({
      userIP: { ip: '192.168.1.1' },
      isLoading: false,
      isError: false,
      error: null,
    });

    mockUseUserLocation.mockReturnValue({
      userLocation: { latitude: -23.5505, longitude: -46.6333 },
      isLoading: false,
      isError: false,
      error: null,
    });
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  // ✅ Nome descritivo: "deve fazer X quando Y"
  test('deve combinar dados de todos os hooks com sucesso', async () => {
    // Arrange - hooks já configurados no beforeEach

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (combinação de dados)
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedBrowserInfo: CompleteBrowserInfo = {
      browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      os: 'Win32',
      latitude: -23.5505,
      longitude: -46.6333,
      ip: '192.168.1.1',
    };

    expect(result.current.browserInfo).toEqual(expectedBrowserInfo);
    expect(result.current.isError).toBe(false);
  });

  test('deve mostrar loading quando hooks críticos estão carregando', async () => {
    // Arrange
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (estado de loading)
    expect(result.current.isLoading).toBe(true);
    expect(result.current.browserInfo).toBeUndefined();
  });

  test('deve funcionar sem dados de localização (opcional)', async () => {
    // Arrange
    mockUseUserLocation.mockReturnValue({
      userLocation: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Localização negada'),
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (dados opcionais faltando)
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedBrowserInfo: CompleteBrowserInfo = {
      browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      os: 'Win32',
      latitude: null,
      longitude: null,
      ip: '192.168.1.1',
    };

    expect(result.current.browserInfo).toEqual(expectedBrowserInfo);
    expect(result.current.isError).toBe(false); // Localização é opcional
  });

  test('deve funcionar sem dados de IP (opcional)', async () => {
    // Arrange
    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Erro de rede'),
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (IP opcional faltando)
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedBrowserInfo: CompleteBrowserInfo = {
      browser: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      os: 'Win32',
      latitude: -23.5505,
      longitude: -46.6333,
      ip: null,
    };

    expect(result.current.browserInfo).toEqual(expectedBrowserInfo);
    expect(result.current.isError).toBe(false); // IP é opcional
  });

  test('deve retornar erro quando hook crítico de browser falha', async () => {
    // Arrange
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Navigator não disponível'),
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (falha em hook crítico)
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.browserInfo).toBeUndefined();
    expect(result.current.isLoading).toBe(false);
  });

  test('deve exibir toast de erro para falha no IP', async () => {
    // Arrange
    const ipError = new Error('Erro de rede ao obter IP');
    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: false,
      isError: true,
      error: ipError,
    });

    // Act
    renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (notificação de erro)
    await waitFor(
      () => {
        expect(mockToast).toHaveBeenCalledWith({
          title: 'Erro ao obter IP',
          description: 'Não foi possível obter seu endereço IP',
          variant: 'destructive',
        });
      },
      { timeout: 3000 }
    );
  });

  test('deve exibir toast de erro para falha na localização', async () => {
    // Arrange
    const locationError = new Error('Permissão de localização negada');
    mockUseUserLocation.mockReturnValue({
      userLocation: undefined,
      isLoading: false,
      isError: true,
      error: locationError,
    });

    // Act
    renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (notificação de erro de localização)
    await waitFor(
      () => {
        expect(mockToast).toHaveBeenCalledWith({
          title: 'Erro de Localização',
          description:
            'Não foi possível obter sua localização. Verifique se você permitiu o acesso.',
          variant: 'destructive',
        });
      },
      { timeout: 3000 }
    );
  });

  test('deve não considerar loading de localização para estado geral', async () => {
    // Arrange
    mockUseUserLocation.mockReturnValue({
      userLocation: undefined,
      isLoading: true, // Localização ainda carregando
      isError: false,
      error: null,
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (localização não bloqueia loading)
    expect(result.current.isLoading).toBe(false); // Não deve estar loading
    expect(result.current.browserInfo).toBeDefined();
  });

  test('deve fornecer informações detalhadas para debugging', async () => {
    // Arrange - usando valores específicos para testar details
    const browserData = {
      userAgent: 'Test Browser',
      platform: 'TestOS',
    };
    const ipData = { ip: '203.0.113.1' };
    const locationData = { latitude: 40.7128, longitude: -74.006 };

    mockUseBrowserInfo.mockReturnValue({
      browserInfo: browserData,
      isLoading: false,
      isError: false,
      error: null,
    });

    mockUseUserIP.mockReturnValue({
      userIP: ipData,
      isLoading: false,
      isError: false,
      error: null,
    });

    mockUseUserLocation.mockReturnValue({
      userLocation: locationData,
      isLoading: false,
      isError: false,
      error: null,
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (informações de debugging)
    await waitFor(
      () => {
        expect(result.current.details).toEqual({
          browser: {
            data: browserData,
            loading: false,
            error: false,
          },
          ip: {
            data: ipData,
            loading: false,
            error: false,
          },
          location: {
            data: locationData,
            loading: false,
            error: false,
          },
        });
      },
      { timeout: 3000 }
    );
  });

  test('deve lidar com todos os hooks falhando simultaneamente', async () => {
    // Arrange
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Browser info falhou'),
    });

    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: false,
      isError: true,
      error: new Error('IP falhou'),
    });

    mockUseUserLocation.mockReturnValue({
      userLocation: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Localização falhou'),
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (falha total)
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.browserInfo).toBeUndefined();
    expect(result.current.isLoading).toBe(false);

    // Deve exibir toasts para IP e localização
    expect(mockToast).toHaveBeenCalledTimes(2);
  });

  test('deve mapear corretamente userAgent para browser e platform para os', async () => {
    // Arrange
    const testUserAgent =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15';
    const testPlatform = 'MacIntel';

    mockUseBrowserInfo.mockReturnValue({
      browserInfo: {
        userAgent: testUserAgent,
        platform: testPlatform,
      },
      isLoading: false,
      isError: false,
      error: null,
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (mapeamento correto de campos)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          browser: testUserAgent, // userAgent → browser
          os: testPlatform, // platform → os
          latitude: -23.5505,
          longitude: -46.6333,
          ip: '192.168.1.1',
        });
      },
      { timeout: 3000 }
    );
  });

  test('deve funcionar com dados parciais (apenas browser)', async () => {
    // Arrange
    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: false,
      isError: true,
      error: new Error('IP não disponível'),
    });

    mockUseUserLocation.mockReturnValue({
      userLocation: undefined,
      isLoading: false,
      isError: true,
      error: new Error('Localização não disponível'),
    });

    // Act
    const { result } = renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (funcionamento com dados mínimos)
    await waitFor(
      () => {
        expect(result.current.browserInfo).toEqual({
          browser:
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          os: 'Win32',
          latitude: null,
          longitude: null,
          ip: null,
        });
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
  });

  test('deve manter estado consistente durante transições', async () => {
    // Arrange - Inicialmente loading
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    mockUseUserIP.mockReturnValue({
      userIP: undefined,
      isLoading: true,
      isError: false,
      error: null,
    });

    // Act
    const { result, rerender } = renderHook(() => useBrowser(), { wrapper });

    // Assert - Estado inicial (loading)
    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.browserInfo).toBeUndefined();

    // Arrange - Simular carregamento concluído
    mockUseBrowserInfo.mockReturnValue({
      browserInfo: {
        userAgent: 'Mozilla/5.0 Test',
        platform: 'TestPlatform',
      },
      isLoading: false,
      isError: false,
      error: null,
    });

    mockUseUserIP.mockReturnValue({
      userIP: { ip: '203.0.113.1' },
      isLoading: false,
      isError: false,
      error: null,
    });

    // Act - Força re-render
    rerender();

    // Assert - Estado final (loaded)
    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    expect(result.current.isError).toBe(false);
    expect(result.current.browserInfo).toBeDefined();
  });

  test('deve não exibir toast quando não há erro', async () => {
    // Arrange - todos os hooks funcionando sem erro

    // Act
    renderHook(() => useBrowser(), { wrapper });

    // Assert - ✅ Testar comportamento (sem notificações desnecessárias)
    await waitFor(
      () => {
        expect(mockToast).not.toHaveBeenCalled();
      },
      { timeout: 1000 }
    );
  });
});
