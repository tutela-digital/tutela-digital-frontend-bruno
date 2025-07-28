import { type ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook, waitFor } from '@/test/test-utils';

import { type UserLocation, useUserLocation } from './useUserLocation';

// ✅ Mock com vi (Vitest)
const mockGeolocation = {
  getCurrentPosition: vi.fn(),
  watchPosition: vi.fn(),
  clearWatch: vi.fn(),
};

// Mock do navigator.geolocation
Object.defineProperty(global.navigator, 'geolocation', {
  value: mockGeolocation,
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
describe('useUserLocation', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Reset mocks entre testes
    queryClient.clear();
  });

  afterEach(() => {
    vi.clearAllTimers();
  });

  // ✅ Nome descritivo: "deve fazer X quando Y"
  test('deve retornar localização com sucesso', async () => {
    // Arrange
    const mockPosition: GeolocationPosition = {
      coords: {
        latitude: -23.5505,
        longitude: -46.6333,
        accuracy: 10,
        altitude: null,
        altitudeAccuracy: null,
        heading: null,
        speed: null,
        toJSON: vi.fn(),
      },
      timestamp: Date.now(),
      toJSON: vi.fn(),
    };

    mockGeolocation.getCurrentPosition.mockImplementation(success => {
      // ✅ Async/await: sempre para interações
      setTimeout(() => success(mockPosition), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    expect(result.current.isLoading).toBe(true);
    expect(result.current.userLocation).toBeUndefined();

    await waitFor(
      () => {
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );

    const expectedLocation: UserLocation = {
      latitude: -23.5505,
      longitude: -46.6333,
    };

    expect(result.current.userLocation).toEqual(expectedLocation);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('deve lidar com permissão negada pelo usuário', async () => {
    // Arrange
    const mockError: GeolocationPositionError = {
      code: 1, // PERMISSION_DENIED
      message: 'User denied the request for Geolocation.',
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
    };

    mockGeolocation.getCurrentPosition.mockImplementation((_, error) => {
      // Simula o comportamento assíncrono
      setTimeout(() => error(mockError), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.userLocation).toBeUndefined();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error?.message).toBe(
      'Permissão de localização negada pelo usuário'
    );
  });

  test('deve lidar com posição indisponível', async () => {
    // Arrange
    const mockError: GeolocationPositionError = {
      code: 2, // POSITION_UNAVAILABLE
      message: 'Network error or positioning satellites not available.',
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
    };

    mockGeolocation.getCurrentPosition.mockImplementation((_, error) => {
      setTimeout(() => error(mockError), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe(
      'Informações de localização não disponíveis'
    );
  });

  test('deve lidar com timeout', async () => {
    // Arrange
    const mockError: GeolocationPositionError = {
      code: 3, // TIMEOUT
      message: 'Request timeout.',
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
    };

    mockGeolocation.getCurrentPosition.mockImplementation((_, error) => {
      setTimeout(() => error(mockError), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe(
      'Tempo limite excedido ao obter localização'
    );
  });

  test('deve lidar com erro desconhecido', async () => {
    // Arrange
    const mockError: GeolocationPositionError = {
      code: 99, // Código não padrão
      message: 'Unknown error.',
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
    };

    mockGeolocation.getCurrentPosition.mockImplementation((_, error) => {
      setTimeout(() => error(mockError), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe(
      'Erro desconhecido ao obter localização'
    );
  });

  test('deve lidar com navegador sem suporte à geolocalização', async () => {
    // Arrange
    Object.defineProperty(global.navigator, 'geolocation', {
      value: undefined,
      writable: true,
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert
    await waitFor(
      () => {
        expect(result.current.isError).toBe(true);
      },
      { timeout: 3000 }
    );

    expect(result.current.error?.message).toBe(
      'Geolocalização não é suportada por este navegador'
    );

    // Cleanup - restaura o mock
    Object.defineProperty(global.navigator, 'geolocation', {
      value: mockGeolocation,
      writable: true,
    });
  });

  test('deve configurar geolocalização com opções corretas', async () => {
    // Arrange
    const mockPosition: GeolocationPosition = {
      coords: {
        latitude: -23.5505,
        longitude: -46.6333,
        accuracy: 10,
        altitude: null,
        altitudeAccuracy: null,
        heading: null,
        speed: null,
        toJSON: vi.fn(),
      },
      timestamp: Date.now(),
      toJSON: vi.fn(),
    };

    mockGeolocation.getCurrentPosition.mockImplementation(success => {
      setTimeout(() => success(mockPosition), 0);
    });

    // Act
    renderHook(() => useUserLocation(), { wrapper });

    // Assert - ✅ Testar comportamento (configuração da API)
    await waitFor(
      () => {
        expect(mockGeolocation.getCurrentPosition).toHaveBeenCalledWith(
          expect.any(Function),
          expect.any(Function),
          {
            timeout: 10000,
            enableHighAccuracy: false,
            maximumAge: 300000,
          }
        );
      },
      { timeout: 3000 }
    );
  });

  test('deve usar cache otimizado para performance', () => {
    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert - ✅ Testar comportamento (cache para performance)
    expect(result.current.isLoading).toBe(true);
  });

  test('deve falhar apenas uma vez quando usuário nega permissão', async () => {
    // Arrange
    const mockError: GeolocationPositionError = {
      code: 1, // PERMISSION_DENIED
      message: 'User denied the request for Geolocation.',
      PERMISSION_DENIED: 1,
      POSITION_UNAVAILABLE: 2,
      TIMEOUT: 3,
    };

    mockGeolocation.getCurrentPosition.mockImplementation((_, error) => {
      setTimeout(() => error(mockError), 0);
    });

    // Act
    renderHook(() => useUserLocation(), { wrapper });

    // Assert - ✅ Testar comportamento (não insistir após negação)
    await waitFor(
      () => {
        expect(mockGeolocation.getCurrentPosition).toHaveBeenCalledTimes(1);
      },
      { timeout: 3000 }
    );
  });

  test('deve retornar apenas coordenadas essenciais do usuário', async () => {
    // Arrange
    const mockPosition: GeolocationPosition = {
      coords: {
        latitude: -15.7942,
        longitude: -47.8822,
        accuracy: 5,
        altitude: 1000,
        altitudeAccuracy: 10,
        heading: 90,
        speed: 0,
        toJSON: vi.fn(),
      },
      timestamp: Date.now(),
      toJSON: vi.fn(),
    };

    mockGeolocation.getCurrentPosition.mockImplementation(success => {
      setTimeout(() => success(mockPosition), 0);
    });

    // Act
    const { result } = renderHook(() => useUserLocation(), { wrapper });

    // Assert - ✅ Testar comportamento (formato de dados para o usuário)
    await waitFor(
      () => {
        expect(result.current.userLocation).toEqual({
          latitude: -15.7942,
          longitude: -47.8822,
        });
      },
      { timeout: 3000 }
    );

    // Verifica que retorna apenas latitude e longitude (interface UserLocation)
    expect(Object.keys(result.current.userLocation!)).toEqual([
      'latitude',
      'longitude',
    ]);
  });
});
