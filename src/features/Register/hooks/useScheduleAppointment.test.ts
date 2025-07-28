import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, Mock, vi } from 'vitest';

import schedulingApi from '@/services/schedulingApi';

import { AvailableSlot } from '../types/scheduling';

import { useScheduleAppointment } from './useScheduleAppointment';

// Mocks
vi.mock('@/services/schedulingApi');

describe('useScheduleAppointment', () => {
  // Dados mock
  const mockUserId = 'user-123';
  const mockToken = 'auth-token-456';

  const mockAvailableSlots: AvailableSlot[] = [
    {
      id: 'slot-1',
      date_time_init: '2025-07-25T10:00:00Z',
      date_time_end: '2025-07-25T11:00:00Z',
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

  const mockSuccessResponse = {
    data: {
      id: 'appointment-1',
      status: 'scheduled',
      slot: mockAvailableSlots[0],
    },
  };

  // Setup de teste
  const createWrapper = () => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });
    return ({ children }: { children: React.ReactNode }) =>
      React.createElement(
        QueryClientProvider,
        { client: queryClient },
        children
      );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Configuração da Mutation', () => {
    it('deve retornar instância de mutation corretamente configurada', () => {
      // Arrange
      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      // Act
      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Assert
      expect(result.current.mutate).toBeDefined();
      expect(result.current.isPending).toBe(false);
      expect(result.current.isError).toBe(false);
      expect(result.current.isSuccess).toBe(false);
      expect(result.current.data).toBeUndefined();
    });

    it('deve aceitar callbacks opcionais onSuccess e onError', () => {
      // Arrange
      const onSuccess = vi.fn();
      const onError = vi.fn();
      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
        onSuccess,
        onError,
      };

      // Act
      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Assert - Mutation deve estar configurada corretamente
      expect(result.current.mutate).toBeDefined();
      expect(onSuccess).not.toHaveBeenCalled();
      expect(onError).not.toHaveBeenCalled();
    });
  });

  describe('Agendamento Bem-sucedido', () => {
    it('deve agendar compromisso com sucesso', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual(mockSuccessResponse.data);
      expect(schedulingApi.post).toHaveBeenCalledWith(
        '/scheduler',
        {
          user_id: mockUserId,
          available_dates_id: mockAvailableSlots[0],
        },
        {
          headers: {
            'user-id': mockUserId,
            Authorization: `Bearer ${mockToken}`,
          },
        }
      );
    });

    it('deve chamar callback onSuccess quando fornecido', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);
      const onSuccess = vi.fn();

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
        onSuccess,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    it('deve criar payload correto com slot selecionado', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-2' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(schedulingApi.post).toHaveBeenCalledWith(
        '/scheduler',
        {
          user_id: mockUserId,
          available_dates_id: mockAvailableSlots[1],
        },
        {
          headers: {
            'user-id': mockUserId,
            Authorization: `Bearer ${mockToken}`,
          },
        }
      );
    });
  });

  describe('Tratamento de Erros', () => {
    it('deve lidar com erro quando slot não existe', async () => {
      // Arrange
      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-inexistente' });

      // Assert
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(
        new Error('Slot selecionado não encontrado')
      );
      expect(schedulingApi.post).not.toHaveBeenCalled();
    });

    it('deve lidar com erro da API', async () => {
      // Arrange
      const apiError = new Error('Erro interno do servidor');
      (schedulingApi.post as Mock).mockRejectedValue(apiError);

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(apiError);
    });

    it('deve chamar callback onError quando fornecido', async () => {
      // Arrange
      const apiError = new Error('Erro da API');
      (schedulingApi.post as Mock).mockRejectedValue(apiError);
      const onError = vi.fn();

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
        onError,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(onError).toHaveBeenCalledTimes(1);
    });

    it('deve lidar com availableSlots undefined', async () => {
      // Arrange
      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: undefined,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(
        new Error('Slot selecionado não encontrado')
      );
    });

    it('deve lidar com availableSlots vazio', async () => {
      // Arrange
      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: [],
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(
        new Error('Slot selecionado não encontrado')
      );
    });
  });

  describe('Headers de Autenticação', () => {
    it('deve incluir userId e token nos headers', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(schedulingApi.post).toHaveBeenCalledWith(
        '/scheduler',
        expect.any(Object),
        {
          headers: {
            'user-id': mockUserId,
            Authorization: `Bearer ${mockToken}`,
          },
        }
      );
    });

    it('deve formatar token com Bearer prefix', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);
      const customToken = 'custom-token-789';

      const options = {
        userId: mockUserId,
        token: customToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      const [[, , config]] = (schedulingApi.post as Mock).mock.calls;
      expect(config.headers.Authorization).toBe(`Bearer ${customToken}`);
    });
  });

  describe('Estados da Mutation', () => {
    it('deve gerenciar estados corretamente durante o ciclo de vida', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockImplementation(
        () =>
          new Promise(resolve =>
            setTimeout(() => resolve(mockSuccessResponse), 100)
          )
      );

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Assert - Estado inicial
      expect(result.current.isPending).toBe(false);
      expect(result.current.isError).toBe(false);
      expect(result.current.isSuccess).toBe(false);

      // Act - Iniciar mutation
      result.current.mutate({ slotId: 'slot-1' });

      // Assert - Estado pending (aguardar mudança de estado)
      await waitFor(() => {
        expect(result.current.isPending).toBe(true);
      });

      // Assert - Estado final
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.isPending).toBe(false);
      expect(result.current.isError).toBe(false);
    });
  });

  describe('Payload da Requisição', () => {
    it('deve enviar estrutura correta de payload', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);
      const expectedSlot = mockAvailableSlots[0];

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-1' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      const [[endpoint, payload]] = (schedulingApi.post as Mock).mock.calls;
      expect(endpoint).toBe('/scheduler');
      expect(payload).toEqual({
        user_id: mockUserId,
        available_dates_id: expectedSlot,
      });
    });

    it('deve incluir slot completo no payload, não apenas o ID', async () => {
      // Arrange
      (schedulingApi.post as Mock).mockResolvedValue(mockSuccessResponse);

      const options = {
        userId: mockUserId,
        token: mockToken,
        availableSlots: mockAvailableSlots,
      };

      const { result } = renderHook(() => useScheduleAppointment(options), {
        wrapper: createWrapper(),
      });

      // Act
      result.current.mutate({ slotId: 'slot-2' });

      // Assert
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      const [[, payload]] = (schedulingApi.post as Mock).mock.calls;
      expect(payload.available_dates_id).toEqual(mockAvailableSlots[1]);
      expect(payload.available_dates_id).toHaveProperty('id', 'slot-2');
      expect(payload.available_dates_id).toHaveProperty('date_time_init');
      expect(payload.available_dates_id).toHaveProperty('date_time_end');
    });
  });
});
