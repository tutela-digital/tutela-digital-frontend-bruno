import { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import schedulingApi from '@/services/schedulingApi';
import { renderHook, waitFor } from '@/test/test-utils';

import { useAppointments } from './useAppointments';

// Mock the API module
vi.mock('@/services/schedulingApi');

// Test constants
const MOCK_USER_ID = 'user_456';
const MOCK_DATE = '2024-01-15T10:00:00.000Z';

// Create a client for the tests
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Disable retries for tests
    },
  },
});

const wrapper = ({ children }: { children: ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

describe('useAppointments', () => {
  const mockAppointmentResponse = {
    id: 'appt_123',
    user_id: MOCK_USER_ID,
    available_dates: {
      id: 'date_789',
      date_time_init: MOCK_DATE,
      date_time_end: MOCK_DATE,
      meeting_duration_minutes: 30,
      status: 'scheduled',
    },
    created_at: MOCK_DATE,
    canceled_at: 'null',
    status: 'active',
  };

  beforeEach(() => {
    // Reset mocks before each test
    vi.clearAllMocks();
    queryClient.clear();
  });

  test('deve buscar e retornar os agendamentos com sucesso', async () => {
    // Arrange
    const mockedGet = vi
      .mocked(schedulingApi.get)
      .mockResolvedValue({ data: mockAppointmentResponse });
    const { result } = renderHook(
      () => useAppointments().getAppointmentsById({ userId: MOCK_USER_ID }),
      {
        wrapper,
      }
    );

    // Act & Assert
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(mockAppointmentResponse);
    expect(mockedGet).toHaveBeenCalledWith(`/scheduler/${MOCK_USER_ID}`, {});
    expect(mockedGet).toHaveBeenCalledTimes(1);
  });

  test('deve lidar com erros da API ao buscar agendamentos', async () => {
    // Arrange
    const error = new Error('Failed to fetch');
    vi.mocked(schedulingApi.get).mockRejectedValue(error);
    const { result } = renderHook(
      () => useAppointments().getAppointmentsById({ userId: MOCK_USER_ID }),
      {
        wrapper,
      }
    );

    // Act & Assert
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toEqual(error);
    expect(result.current.data).toBeUndefined();
  });

  test('não deve buscar agendamentos se o userId for nulo ou indefinido', () => {
    // Arrange
    const { result } = renderHook(
      () => useAppointments().getAppointmentsById({ userId: '' }),
      {
        wrapper,
      }
    );

    // Assert
    expect(result.current.isPending).toBe(true); // Remains pending because it's disabled
    expect(result.current.isFetching).toBe(false);
    expect(schedulingApi.get).not.toHaveBeenCalled();
  });
});
