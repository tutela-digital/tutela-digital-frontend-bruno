import { beforeEach, describe, expect, test, vi } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import { useScheduling } from './useScheduling';
import { Step } from './useWizard';

// Mocks dos hooks utilizados
vi.mock('@ebay/nice-modal-react', () => ({
  useModal: vi.fn(),
}));

vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: vi.fn(),
}));

vi.mock('@/features/Login/components/ModalAppointment', () => ({
  showModalAppointment: vi.fn(),
}));

vi.mock('./useAuth');
vi.mock('./useAvailableSlots');
vi.mock('./useScheduleAppointment');
vi.mock('./useWizard');

describe('useScheduling', () => {
  const mockHide = vi.fn();
  const mockToast = vi.fn();
  const mockScheduleAppointment = vi.fn();
  const mockShowModalAppointment = vi.fn();

  const mockToken = 'test-token';
  const mockUserId = 'test-user-id';
  const mockAvailableSlots = [
    {
      id: 'slot-1',
      date_time_init: '2025-07-25T09:00:00Z',
      date_time_end: '2025-07-25T10:00:00Z',
      meeting_duration_minutes: 60,
      status: 'available' as const,
    },
  ];

  beforeEach(async () => {
    vi.clearAllMocks();

    const { useModal } = await import('@ebay/nice-modal-react');
    const { useToast } = await import('@/shared/hooks/use-toast');
    const { showModalAppointment } = await import(
      '@/features/Login/components/ModalAppointment'
    );
    const useAuth = await import('./useAuth');
    const { useAvailableSlots } = await import('./useAvailableSlots');
    const { useScheduleAppointment } = await import('./useScheduleAppointment');
    const useWizard = await import('./useWizard');

    vi.mocked(useModal).mockReturnValue({
      hide: mockHide,
    } as unknown as ReturnType<typeof useModal>);
    vi.mocked(useToast).mockReturnValue({
      toast: mockToast,
    } as unknown as ReturnType<typeof useToast>);
    vi.mocked(showModalAppointment).mockImplementation(
      mockShowModalAppointment
    );
    vi.mocked(useAuth.default).mockReturnValue(mockToken);

    // Mock do useWizard para retornar valores baseados no seletor
    vi.mocked(useWizard.default).mockImplementation(selector => {
      const state = {
        step: Step.AGENDAMENTO,
        userId: mockUserId,
        setStep: vi.fn(),
        gotToNextStep: vi.fn(),
        gotToPrevStep: vi.fn(),
        initializeStep: vi.fn(),
        setUserId: vi.fn(),
        planId: undefined,
        setPlanId: vi.fn(),
        plan: undefined,
        setPlan: vi.fn(),
        temporaryLogin: undefined,
        setTemporaryLogin: vi.fn(),
      };
      return selector(state);
    });

    vi.mocked(useAvailableSlots).mockReturnValue({
      data: mockAvailableSlots,
      isLoading: false,
      isError: false,
    } as unknown as ReturnType<typeof useAvailableSlots>);

    vi.mocked(useScheduleAppointment).mockReturnValue({
      mutate: mockScheduleAppointment,
      isPending: false,
    } as unknown as ReturnType<typeof useScheduleAppointment>);
  });

  test('deve retornar dados de slots disponíveis', () => {
    const { result } = renderHook(() => useScheduling());

    expect(result.current.availableDates).toBeDefined();
    expect(result.current.isLoading).toBe(false);
    expect(result.current.schedule).toBeInstanceOf(Function);
  });

  test('deve agendar horário com id string', () => {
    const { result } = renderHook(() => useScheduling());
    const slotId = 'slot-123';

    act(() => {
      result.current.schedule(slotId);
    });

    expect(mockScheduleAppointment).toHaveBeenCalledWith({ slotId });
  });

  test('deve agendar horário com objeto contendo id', () => {
    const { result } = renderHook(() => useScheduling());
    const slotData = { id: 'slot-456' };

    act(() => {
      result.current.schedule(slotData);
    });

    expect(mockScheduleAppointment).toHaveBeenCalledWith({
      slotId: 'slot-456',
    });
  });

  test('deve retornar estado de carregamento', async () => {
    const { useScheduleAppointment } = await import('./useScheduleAppointment');

    vi.mocked(useScheduleAppointment).mockReturnValue({
      mutate: mockScheduleAppointment,
      isPending: true,
    } as unknown as ReturnType<typeof useScheduleAppointment>);

    const { result } = renderHook(() => useScheduling());

    expect(result.current.isByScheduling).toBe(true);
  });

  test('deve executar callback de sucesso corretamente', async () => {
    const { useScheduleAppointment } = await import('./useScheduleAppointment');
    const { showModalAppointment } = await import(
      '@/features/Login/components/ModalAppointment'
    );

    renderHook(() => useScheduling());

    // Capturar os argumentos passados para useScheduleAppointment
    const callArgs = vi.mocked(useScheduleAppointment).mock
      .calls[0]?.[0] as unknown as { onSuccess?: () => void };
    const handleScheduleSuccess = callArgs?.onSuccess;

    // Executar callback de sucesso
    handleScheduleSuccess?.();

    expect(mockHide).toHaveBeenCalled();
    expect(mockToast).toHaveBeenCalledWith({
      title: 'Cadastro realizado com sucesso',
      description:
        'Você receberá um e-mail com mais detalhes sobre o agendamento no cartório',
      variant: 'success',
    });
    expect(vi.mocked(showModalAppointment)).toHaveBeenCalledWith({
      userId: mockUserId,
    });
  });

  test('deve executar callback de erro corretamente', async () => {
    const { useScheduleAppointment } = await import('./useScheduleAppointment');

    renderHook(() => useScheduling());

    const callArgs = vi.mocked(useScheduleAppointment).mock
      .calls[0]?.[0] as unknown as { onError?: () => void };
    const handleScheduleError = callArgs?.onError;

    handleScheduleError?.();

    expect(mockToast).toHaveBeenCalledWith({
      title: 'Erro ao agendar',
      description: 'Tente novamente mais tarde',
      variant: 'destructive',
    });
  });

  test('não deve chamar showModalAppointment se userId for null', async () => {
    const useWizard = await import('./useWizard');
    const { showModalAppointment } = await import(
      '@/features/Login/components/ModalAppointment'
    );

    // Mock com userId null
    vi.mocked(useWizard.default).mockImplementation(selector => {
      const state = {
        step: Step.AGENDAMENTO,
        userId: undefined,
        setStep: vi.fn(),
        gotToNextStep: vi.fn(),
        gotToPrevStep: vi.fn(),
        initializeStep: vi.fn(),
        setUserId: vi.fn(),
        planId: undefined,
        setPlanId: vi.fn(),
        plan: undefined,
        setPlan: vi.fn(),
        temporaryLogin: undefined,
        setTemporaryLogin: vi.fn(),
      };
      return selector(state);
    });

    renderHook(() => useScheduling());

    const { useScheduleAppointment } = await import('./useScheduleAppointment');
    const callArgs = vi.mocked(useScheduleAppointment).mock
      .calls[0]?.[0] as unknown as { onSuccess?: () => void };
    const handleScheduleSuccess = callArgs?.onSuccess;

    handleScheduleSuccess?.();

    expect(mockHide).toHaveBeenCalled();
    expect(mockToast).toHaveBeenCalled();
    expect(vi.mocked(showModalAppointment)).not.toHaveBeenCalled();
  });

  test('deve verificar parâmetros passados para useAvailableSlots', async () => {
    const { useAvailableSlots } = await import('./useAvailableSlots');

    renderHook(() => useScheduling());

    expect(useAvailableSlots).toHaveBeenCalledWith({
      userId: mockUserId,
      token: mockToken,
      enabled: true, // step === Step.AGENDAMENTO
    });
  });

  test('deve desabilitar useAvailableSlots quando step não é AGENDAMENTO', async () => {
    const useWizard = await import('./useWizard');
    const { useAvailableSlots } = await import('./useAvailableSlots');

    vi.mocked(useWizard.default).mockImplementation(selector => {
      const state = {
        step: Step.DADOS_PESSOAIS,
        userId: mockUserId,
        setStep: vi.fn(),
        gotToNextStep: vi.fn(),
        gotToPrevStep: vi.fn(),
        initializeStep: vi.fn(),
        setUserId: vi.fn(),
        planId: undefined,
        setPlanId: vi.fn(),
        plan: undefined,
        setPlan: vi.fn(),
        temporaryLogin: undefined,
        setTemporaryLogin: vi.fn(),
      };
      return selector(state);
    });

    renderHook(() => useScheduling());

    expect(useAvailableSlots).toHaveBeenCalledWith({
      userId: mockUserId,
      token: mockToken,
      enabled: false, // step !== Step.AGENDAMENTO
    });
  });
});
