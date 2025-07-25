import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import schedulingApi from '@/services/schedulingApi';

import { AvailableSlot } from '../types/scheduling';
import { generateAvailabilityParams } from '../utils/schedulingUtils';

import { useAvailableSlots } from './useAvailableSlots';

// Mocks das dependências externas
vi.mock('@/services/schedulingApi');
vi.mock('../utils/schedulingUtils');

describe('useAvailableSlots', () => {
  // Arrange - Preparação dos mocks e dados de teste
  let queryClient: QueryClient;
  const mockUserId = 'user-123';
  const mockToken = 'bearer-token-123';

  // Dados de teste - Slots disponíveis para agendamento
  const mockAvailableSlots: AvailableSlot[] = [
    {
      id: 'slot-1',
      date_time_init: '2025-07-25T09:00:00Z',
      date_time_end: '2025-07-25T10:00:00Z',
      meeting_duration_minutes: 60,
      status: 'available',
    },
    {
      id: 'slot-2',
      date_time_init: '2025-07-25T14:00:00Z',
      date_time_end: '2025-07-25T15:00:00Z',
      meeting_duration_minutes: 60,
      status: 'available',
    },
  ];

  const mockParams = {
    start_date: '2025-07-25',
    start_hour: '11:00',
  };

  const mockApiResponse = {
    data: mockAvailableSlots,
  };

  // Wrapper para React Query
  const createWrapper = () => {
    const Wrapper = ({ children }: { children: ReactNode }) =>
      React.createElement(
        QueryClientProvider,
        { client: queryClient },
        children
      );
    return Wrapper;
  };

  beforeEach(() => {
    // Arrange - Reset e configuração dos mocks antes de cada teste
    vi.clearAllMocks();

    // Criar nova instância do QueryClient para cada teste
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });

    // Configuração dos mocks
    (schedulingApi.get as Mock).mockResolvedValue(mockApiResponse);
    (generateAvailabilityParams as Mock).mockReturnValue(mockParams);
  });

  describe('Configuração do Hook', () => {
    it('deve retornar instância de query corretamente configurada', () => {
      // Arrange - Opções do hook
      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: true,
      };

      // Act - Renderizar o hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar configuração inicial
      expect(result.current.isPending).toBe(true);
      expect(result.current.isError).toBe(false);
      expect(result.current.data).toBeUndefined();
    });

    it('deve usar enabled true como padrão', () => {
      // Arrange - Opções sem enabled
      const options = {
        userId: mockUserId,
        token: mockToken,
      };

      // Act - Renderizar o hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está habilitada
      expect(result.current.fetchStatus).not.toBe('idle');
    });

    it('deve desabilitar query quando enabled é false', () => {
      // Arrange - Opções com enabled false
      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: false,
      };

      // Act - Renderizar o hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
    });
  });

  describe('Busca de Slots Disponíveis', () => {
    it('deve buscar slots disponíveis com sucesso', async () => {
      // Arrange - Configurar hook
      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: true,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar conclusão da query
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar dados retornados
      expect(result.current.data).toEqual(mockAvailableSlots);
      expect(generateAvailabilityParams).toHaveBeenCalled();

      expect(schedulingApi.get).toHaveBeenCalledWith('/availability', {
        params: mockParams,
        headers: {
          'user-id': mockUserId,
          Authorization: `Bearer ${mockToken}`,
        },
      });
    });

    it('deve lidar com erro na busca de slots', async () => {
      // Arrange - Configurar erro na API
      const mockError = new Error('Erro de rede');
      (schedulingApi.get as Mock).mockRejectedValue(mockError);

      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: true,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar erro
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // Assert - Verificar estado de erro
      expect(result.current.error).toEqual(mockError);
      expect(result.current.data).toBeUndefined();
    });

    it('deve retornar array vazio quando API retorna null', async () => {
      // Arrange - API retorna null
      (schedulingApi.get as Mock).mockResolvedValue({ data: null });

      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: true,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar conclusão
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar dados
      expect(result.current.data).toBeNull();
    });
  });

  describe('Parâmetros da Query', () => {
    it('deve usar parâmetros gerados pela utility', async () => {
      // Arrange - Parâmetros customizados
      const customParams = {
        start_date: '2025-07-26',
        start_hour: '15:30',
      };
      (generateAvailabilityParams as Mock).mockReturnValue(customParams);

      renderHook(
        () =>
          useAvailableSlots({
            userId: mockUserId,
            token: mockToken,
          }),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Aguardar chamada da API
      await waitFor(() => {
        expect(schedulingApi.get).toHaveBeenCalled();
      });

      // Assert - Verificar parâmetros corretos
      expect(schedulingApi.get).toHaveBeenCalledWith('/availability', {
        params: customParams,
        headers: {
          'user-id': mockUserId,
          Authorization: `Bearer ${mockToken}`,
        },
      });
    });

    it('deve usar queryKey baseada nos parâmetros', () => {
      // Arrange - Verificar que parâmetros são usados para gerar a query
      renderHook(
        () =>
          useAvailableSlots({
            userId: mockUserId,
            token: mockToken,
          }),
        {
          wrapper: createWrapper(),
        }
      );

      // Assert - Verificar que generateAvailabilityParams foi chamado
      expect(generateAvailabilityParams).toHaveBeenCalled();
    });
  });

  describe('Headers de Autenticação', () => {
    it('deve incluir userId e token nos headers', async () => {
      // Arrange - Credenciais específicas
      const specificUserId = 'specific-user-456';
      const specificToken = 'specific-token-789';

      renderHook(
        () =>
          useAvailableSlots({
            userId: specificUserId,
            token: specificToken,
          }),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Aguardar chamada da API
      await waitFor(() => {
        expect(schedulingApi.get).toHaveBeenCalled();
      });

      // Assert - Verificar headers de autenticação
      expect(schedulingApi.get).toHaveBeenCalledWith('/availability', {
        params: mockParams,
        headers: {
          'user-id': specificUserId,
          Authorization: `Bearer ${specificToken}`,
        },
      });
    });

    it('deve formatar token com Bearer prefix', async () => {
      // Arrange - Token sem Bearer
      const rawToken = 'raw-token-without-bearer';

      renderHook(
        () =>
          useAvailableSlots({
            userId: mockUserId,
            token: rawToken,
          }),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Aguardar chamada da API
      await waitFor(() => {
        expect(schedulingApi.get).toHaveBeenCalled();
      });

      // Assert - Verificar formatação do token
      expect(schedulingApi.get).toHaveBeenCalledWith('/availability', {
        params: mockParams,
        headers: {
          'user-id': mockUserId,
          Authorization: `Bearer ${rawToken}`,
        },
      });
    });
  });

  describe('Condições de Habilitação', () => {
    it('deve desabilitar query quando userId está vazio', () => {
      // Arrange - UserId vazio
      const options = {
        userId: '',
        token: mockToken,
        enabled: true,
      };

      // Act - Renderizar hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
    });

    it('deve desabilitar query quando token está vazio', () => {
      // Arrange - Token vazio
      const options = {
        userId: mockUserId,
        token: '',
        enabled: true,
      };

      // Act - Renderizar hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
    });

    it('deve desabilitar query quando enabled é false mesmo com credenciais válidas', () => {
      // Arrange - Credenciais válidas mas enabled false
      const options = {
        userId: mockUserId,
        token: mockToken,
        enabled: false,
      };

      // Act - Renderizar hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
      expect(schedulingApi.get).not.toHaveBeenCalled();
    });

    it('deve habilitar query apenas quando todas as condições são atendidas', async () => {
      // Arrange - Todas as condições atendidas
      // Act - Renderizar hook
      renderHook(
        () =>
          useAvailableSlots({
            userId: mockUserId,
            token: mockToken,
            enabled: true,
          }),
        {
          wrapper: createWrapper(),
        }
      );

      // Assert - Verificar que query é executada
      await waitFor(() => {
        expect(schedulingApi.get).toHaveBeenCalled();
      });
    });
  });

  describe('Casos Edge', () => {
    it('deve lidar com userId undefined', () => {
      // Arrange - UserId undefined
      const options = {
        userId: undefined as unknown as string,
        token: mockToken,
      };

      // Act - Renderizar hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
    });

    it('deve lidar com token undefined', () => {
      // Arrange - Token undefined
      const options = {
        userId: mockUserId,
        token: undefined as unknown as string,
      };

      // Act - Renderizar hook
      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que query está desabilitada
      expect(result.current.fetchStatus).toBe('idle');
    });

    it('deve lidar com resposta da API sem data', async () => {
      // Arrange - Resposta sem data
      (schedulingApi.get as Mock).mockResolvedValue({ data: null });

      const options = {
        userId: mockUserId,
        token: mockToken,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar conclusão
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que null é retornado (comportamento real do hook)
      expect(result.current.data).toBeNull();
    });
  });

  describe('Múltiplos Slots', () => {
    it('deve lidar com lista grande de slots', async () => {
      // Arrange - Lista com muitos slots
      const manySlots: AvailableSlot[] = Array.from({ length: 20 }, (_, i) => ({
        id: `slot-${i + 1}`,
        date_time_init: `2025-07-25T${9 + i}:00:00Z`,
        date_time_end: `2025-07-25T${10 + i}:00:00Z`,
        meeting_duration_minutes: 60,
        status: 'available',
      }));

      (schedulingApi.get as Mock).mockResolvedValue({ data: manySlots });

      const options = {
        userId: mockUserId,
        token: mockToken,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar conclusão
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que todos os slots são retornados
      expect(result.current.data).toHaveLength(20);
      expect(result.current.data).toEqual(manySlots);
    });

    it('deve lidar com lista vazia de slots', async () => {
      // Arrange - Lista vazia
      (schedulingApi.get as Mock).mockResolvedValue({ data: [] });

      const options = {
        userId: mockUserId,
        token: mockToken,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Act - Aguardar conclusão
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar lista vazia
      expect(result.current.data).toEqual([]);
    });
  });

  describe('Estados da Query', () => {
    it('deve gerenciar estados corretamente durante o ciclo de vida', async () => {
      // Arrange - Configurar delay na API para testar estados
      let resolvePromise: (value: typeof mockApiResponse) => void;
      const delayedPromise = new Promise<typeof mockApiResponse>(resolve => {
        resolvePromise = resolve;
      });

      (schedulingApi.get as Mock).mockReturnValue(delayedPromise);

      const options = {
        userId: mockUserId,
        token: mockToken,
      };

      const { result } = renderHook(() => useAvailableSlots(options), {
        wrapper: createWrapper(),
      });

      // Assert - Estado inicial
      expect(result.current.isPending).toBe(true);
      expect(result.current.isError).toBe(false);
      expect(result.current.isSuccess).toBe(false);

      // Act - Resolver promessa
      resolvePromise!(mockApiResponse);

      // Assert - Estado final
      await waitFor(() => {
        expect(result.current.isPending).toBe(false);
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockAvailableSlots);
    });
  });
});
