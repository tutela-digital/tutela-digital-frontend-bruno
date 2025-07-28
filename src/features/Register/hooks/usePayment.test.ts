import { act, renderHook } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useToast } from '@/shared/hooks/use-toast';

import { Payment } from '../types';

import { usePayment } from './usePayment';
import { useProcessPayment } from './useProcessPayment';
import useWizard from './useWizard';

// Mocks das dependências externas
vi.mock('@/shared/hooks/use-toast');
vi.mock('./useProcessPayment');
vi.mock('./useWizard');

describe('usePayment', () => {
  // Arrange - Preparação dos mocks e dados de teste
  const mockToast = vi.fn();
  const mockGotToNextStep = vi.fn();
  const mockMutate = vi.fn();
  const mockUserId = 'user-123';

  const mockPlan: Payment['plan'] = {
    name: 'Plano Básico',
    amount: 29.9,
    interval: 'monthly',
    installments: 1,
    trialPeriod: 7,
  };

  // Mock do useProcessPayment retornado
  const mockProcessPaymentReturn = {
    isPending: false,
    mutate: mockMutate,
    isError: false,
    isSuccess: false,
    data: undefined,
    error: null,
    reset: vi.fn(),
    mutateAsync: vi.fn(),
  };

  beforeEach(() => {
    // Arrange - Reset e configuração dos mocks antes de cada teste
    vi.clearAllMocks();

    // Configuração dos mocks
    (useToast as Mock).mockReturnValue({
      toast: mockToast,
    });

    (useWizard as unknown as Mock).mockReturnValue({
      gotToNextStep: mockGotToNextStep,
      userId: mockUserId,
      plan: mockPlan,
    });

    (useProcessPayment as Mock).mockReturnValue(mockProcessPaymentReturn);
  });

  describe('Configuração do Hook', () => {
    it('deve retornar funções e estados corretos', () => {
      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar interface retornada
      expect(result.current.isPaying).toBe(false);
      expect(typeof result.current.pay).toBe('function');
      expect(result.current.isError).toBe(false);
      expect(result.current.isSuccess).toBe(false);
      expect(result.current.data).toBeUndefined();
      expect(result.current.error).toBeNull();
      expect(typeof result.current.reset).toBe('function');
      expect(typeof result.current.mutateAsync).toBe('function');
    });

    it('deve configurar useProcessPayment com parâmetros corretos', () => {
      // Act - Renderizar o hook
      renderHook(() => usePayment());

      // Assert - Verificar configuração do useProcessPayment
      expect(useProcessPayment).toHaveBeenCalledWith({
        userId: mockUserId,
        plan: mockPlan,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });
  });

  describe('Callback de Sucesso', () => {
    it('deve avançar para próximo step quando pagamento for bem-sucedido', () => {
      // Arrange - Configurar mock para capturar callback
      let onSuccessCallback: () => void;
      (useProcessPayment as Mock).mockImplementation(({ onSuccess }) => {
        onSuccessCallback = onSuccess;
        return mockProcessPaymentReturn;
      });

      // Act - Renderizar hook e simular sucesso
      renderHook(() => usePayment());

      // Executar callback de sucesso
      act(() => {
        onSuccessCallback();
      });

      // Assert - Verificar que avançou para próximo step
      expect(mockGotToNextStep).toHaveBeenCalled();
      expect(mockToast).not.toHaveBeenCalled();
    });
  });

  describe('Callback de Erro', () => {
    it('deve mostrar toast de erro quando pagamento falhar', () => {
      // Arrange - Configurar mock para capturar callback
      let onErrorCallback: () => void;
      (useProcessPayment as Mock).mockImplementation(({ onError }) => {
        onErrorCallback = onError;
        return mockProcessPaymentReturn;
      });

      // Act - Renderizar hook e simular erro
      renderHook(() => usePayment());

      // Executar callback de erro
      act(() => {
        onErrorCallback();
      });

      // Assert - Verificar toast de erro
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao processar pagamento',
        description: 'Verifique os dados do cartão e tente novamente',
        variant: 'destructive',
      });
      expect(mockGotToNextStep).not.toHaveBeenCalled();
    });
  });

  describe('Estado de Loading', () => {
    it('deve refletir estado de loading corretamente', () => {
      // Arrange - Configurar estado de loading
      (useProcessPayment as Mock).mockReturnValue({
        ...mockProcessPaymentReturn,
        isPending: true,
      });

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar estado de loading
      expect(result.current.isPaying).toBe(true);
    });

    it('deve refletir estado idle corretamente', () => {
      // Arrange - Configurar estado idle
      (useProcessPayment as Mock).mockReturnValue({
        ...mockProcessPaymentReturn,
        isPending: false,
      });

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar estado idle
      expect(result.current.isPaying).toBe(false);
    });
  });

  describe('Função de Pagamento', () => {
    it('deve chamar função mutate do useProcessPayment', () => {
      // Arrange - Dados de pagamento
      const paymentData = {
        cardNumber: '1234-5678-9012-3456',
        holder: 'João Silva',
        expirationDate: '12/2025',
        securityCode: '123',
        email: 'joao@exemplo.com',
        phone: '(11) 9 9999-9999',
        cpf_cnpj: '12345678901',
        address: {
          street: 'Rua das Flores',
          number: '123',
          zipCode: '12345-678',
          city: 'São Paulo',
          state: 'SP',
          country: 'Brasil',
        },
      };

      const { result } = renderHook(() => usePayment());

      // Act - Executar pagamento
      act(() => {
        result.current.pay(paymentData);
      });

      // Assert - Verificar chamada da função mutate
      expect(mockMutate).toHaveBeenCalledWith(paymentData);
    });
  });

  describe('Estados de Erro e Sucesso', () => {
    it('deve refletir estado de erro corretamente', () => {
      // Arrange - Configurar estado de erro
      const mockError = new Error('Erro de pagamento');
      (useProcessPayment as Mock).mockReturnValue({
        ...mockProcessPaymentReturn,
        isError: true,
        error: mockError,
      });

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar estado de erro
      expect(result.current.isError).toBe(true);
      expect(result.current.error).toEqual(mockError);
    });

    it('deve refletir estado de sucesso corretamente', () => {
      // Arrange - Configurar estado de sucesso
      const mockData = { paymentId: 'payment-123' };
      (useProcessPayment as Mock).mockReturnValue({
        ...mockProcessPaymentReturn,
        isSuccess: true,
        data: mockData,
      });

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar estado de sucesso
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data).toEqual(mockData);
    });
  });

  describe('Integração com Wizard', () => {
    it('deve lidar com userId undefined', () => {
      // Arrange - Configurar wizard sem userId
      (useWizard as unknown as Mock).mockReturnValue({
        gotToNextStep: mockGotToNextStep,
        userId: undefined,
        plan: mockPlan,
      });

      // Act - Renderizar o hook
      renderHook(() => usePayment());

      // Assert - Verificar que useProcessPayment foi chamado com undefined
      expect(useProcessPayment).toHaveBeenCalledWith({
        userId: undefined,
        plan: mockPlan,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });

    it('deve lidar com plan undefined', () => {
      // Arrange - Configurar wizard sem plan
      (useWizard as unknown as Mock).mockReturnValue({
        gotToNextStep: mockGotToNextStep,
        userId: mockUserId,
        plan: undefined,
      });

      // Act - Renderizar o hook
      renderHook(() => usePayment());

      // Assert - Verificar que useProcessPayment foi chamado com undefined
      expect(useProcessPayment).toHaveBeenCalledWith({
        userId: mockUserId,
        plan: undefined,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });
  });

  describe('Propriedades Adicionais do Hook', () => {
    it('deve passar todas as propriedades do useProcessPayment', () => {
      // Arrange - Configurar retorno completo
      const completeReturn = {
        ...mockProcessPaymentReturn,
        status: 'idle',
        failureCount: 0,
        failureReason: null,
        variables: undefined,
        context: undefined,
      };

      (useProcessPayment as Mock).mockReturnValue(completeReturn);

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar que todas as propriedades foram passadas
      expect(result.current.status).toBe('idle');
      expect(result.current.failureCount).toBe(0);
      expect(result.current.failureReason).toBe(null);
      expect(result.current.variables).toBeUndefined();
      expect(result.current.context).toBeUndefined();
    });
  });

  describe('Casos Edge', () => {
    it('deve funcionar mesmo sem wizard configurado', () => {
      // Arrange - Configurar wizard vazio
      (useWizard as unknown as Mock).mockReturnValue({
        gotToNextStep: vi.fn(),
        userId: null,
        plan: null,
      });

      // Act - Renderizar o hook (não deve quebrar)
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar que hook funciona
      expect(result.current).toBeDefined();
      expect(typeof result.current.pay).toBe('function');
    });

    it('deve lidar com toast não disponível', () => {
      // Arrange - Configurar toast undefined
      (useToast as Mock).mockReturnValue({
        toast: undefined,
      });

      // Act - Renderizar hook (não deve quebrar)
      const { result } = renderHook(() => usePayment());

      // Assert - Verificar que hook funciona
      expect(result.current).toBeDefined();
    });
  });
});
