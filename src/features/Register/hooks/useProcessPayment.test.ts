import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import paymentApi from '@/services/paymentApi';

import { Payment } from '../types';
import { buildPaymentPayload } from '../utils/paymentUtils';

import { useProcessPayment } from './useProcessPayment';

// Mocks das dependências externas
vi.mock('@/services/paymentApi');
vi.mock('../utils/paymentUtils');

describe('useProcessPayment', () => {
  // Arrange - Preparação dos mocks e dados de teste
  let queryClient: QueryClient;
  const mockOnSuccess = vi.fn();
  const mockOnError = vi.fn();

  // Dados de teste - Configuração básica para pagamento
  const mockUserId = 'user-123';
  const mockPlan: Payment['plan'] = {
    name: 'Plano Básico',
    amount: 29.9,
    interval: 'monthly',
    installments: 1,
    trialPeriod: 7,
  };

  const mockPaymentValues = {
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
      complement: 'Apto 45',
      zipCode: '12345-678',
      city: 'São Paulo',
      state: 'SP',
      country: 'Brasil',
    },
  };

  const mockPayload: Payment = {
    creditCard: {
      cardNumber: '1234567890123456',
      holder: 'JOÃO SILVA',
      expirationDate: '12/2025',
      securityCode: '123',
      saveCard: false,
      userId: mockUserId,
    },
    customer: {
      address: {
        street: 'Rua das Flores',
        number: '123',
        complement: 'Apto 45',
        zipCode: '12345-678',
        city: 'São Paulo',
        state: 'SP',
        country: 'Brasil',
      },
      cpf: '12345678901',
      email: 'joao@exemplo.com',
      name: 'JOÃO SILVA',
      phone: '(11) 9 9999-9999',
      userId: mockUserId,
    },
    plan: mockPlan,
  };

  const mockApiResponse = {
    data: {
      paymentId: 'payment-123',
      status: 'success',
      transactionId: 'trans-456',
    },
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
    (paymentApi.post as Mock).mockResolvedValue(mockApiResponse);
    (buildPaymentPayload as Mock).mockReturnValue(mockPayload);
  });

  describe('Configuração do Hook', () => {
    it('deve retornar instância de mutation corretamente configurada', () => {
      // Arrange - Opções do hook
      const options = {
        userId: mockUserId,
        plan: mockPlan,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      // Act - Renderizar o hook
      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar configuração inicial
      expect(result.current.isPending).toBe(false);
      expect(result.current.isError).toBe(false);
      expect(result.current.isSuccess).toBe(false);
      expect(result.current.data).toBeUndefined();
      expect(typeof result.current.mutate).toBe('function');
      expect(typeof result.current.mutateAsync).toBe('function');
    });

    it('deve aceitar opções sem callbacks opcionais', () => {
      // Arrange - Opções mínimas
      const options = {
        userId: mockUserId,
        plan: mockPlan,
      };

      // Act - Renderizar o hook sem callbacks
      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Assert - Verificar que funciona sem callbacks
      expect(result.current).toBeDefined();
      expect(typeof result.current.mutate).toBe('function');
    });
  });

  describe('Processamento de Pagamento', () => {
    it('deve processar pagamento com sucesso', async () => {
      // Arrange - Configurar hook com callback de sucesso
      const options = {
        userId: mockUserId,
        plan: mockPlan,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação
      result.current.mutate(mockPaymentValues);

      // Assert - Aguardar conclusão da mutação
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Verificar chamadas corretas
      expect(buildPaymentPayload).toHaveBeenCalledWith(
        mockPaymentValues,
        mockUserId,
        mockPlan
      );

      expect(paymentApi.post).toHaveBeenCalledWith(
        '/payments/start',
        mockPayload,
        {
          headers: {
            Authorization: 'jwt-from-the-temporary-login',
            'user-id': mockUserId,
          },
        }
      );

      expect(result.current.data).toEqual(mockApiResponse.data);
      expect(mockOnSuccess).toHaveBeenCalled();
      expect(mockOnError).not.toHaveBeenCalled();
    });

    it('deve lidar com erro de pagamento', async () => {
      // Arrange - Configurar erro na API
      const mockError = new Error('Erro de pagamento');
      (paymentApi.post as Mock).mockRejectedValue(mockError);

      const options = {
        userId: mockUserId,
        plan: mockPlan,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação que falhará
      result.current.mutate(mockPaymentValues);

      // Assert - Aguardar erro
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // Verificar que callbacks corretos foram chamados
      expect(result.current.error).toEqual(mockError);
      expect(mockOnError).toHaveBeenCalledWith(
        mockError,
        mockPaymentValues,
        undefined
      );
      expect(mockOnSuccess).not.toHaveBeenCalled();
    });

    it('deve usar mutateAsync corretamente', async () => {
      // Arrange
      const options = {
        userId: mockUserId,
        plan: mockPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Usar mutateAsync
      const response = await result.current.mutateAsync(mockPaymentValues);

      // Assert - Verificar resposta
      expect(response).toEqual(mockApiResponse.data);
      expect(buildPaymentPayload).toHaveBeenCalledWith(
        mockPaymentValues,
        mockUserId,
        mockPlan
      );
    });
  });

  describe('Integração com API', () => {
    it('deve enviar headers corretos na requisição', async () => {
      // Arrange
      const customUserId = 'custom-user-456';
      const options = {
        userId: customUserId,
        plan: mockPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação
      result.current.mutate(mockPaymentValues);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar headers específicos
      expect(paymentApi.post).toHaveBeenCalledWith(
        '/payments/start',
        mockPayload,
        {
          headers: {
            Authorization: 'jwt-from-the-temporary-login',
            'user-id': customUserId,
          },
        }
      );
    });

    it('deve usar endpoint correto', async () => {
      // Arrange
      const options = {
        userId: mockUserId,
        plan: mockPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação
      result.current.mutate(mockPaymentValues);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar endpoint
      expect(paymentApi.post).toHaveBeenCalledWith(
        '/payments/start',
        expect.any(Object),
        expect.any(Object)
      );
    });
  });

  describe('Estados da Mutation', () => {
    it('deve gerenciar estados corretamente durante o ciclo de vida', async () => {
      // Arrange - Configurar delay na API para testar estados
      let resolvePromise: (value: typeof mockApiResponse) => void;
      const delayedPromise = new Promise<typeof mockApiResponse>(resolve => {
        resolvePromise = resolve;
      });

      (paymentApi.post as Mock).mockReturnValue(delayedPromise);

      const options = {
        userId: mockUserId,
        plan: mockPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Assert - Estado inicial
      expect(result.current.isPending).toBe(false);
      expect(result.current.isIdle).toBe(true);

      // Act - Iniciar mutação
      result.current.mutate(mockPaymentValues);

      // Assert - Aguardar estado de loading
      await waitFor(() => {
        expect(result.current.isPending).toBe(true);
      });

      expect(result.current.isIdle).toBe(false);

      // Act - Resolver promessa
      resolvePromise!(mockApiResponse);

      // Assert - Estado final
      await waitFor(() => {
        expect(result.current.isPending).toBe(false);
        expect(result.current.isSuccess).toBe(true);
      });
    });
  });

  describe('Tratamento de Dados', () => {
    it('deve processar diferentes tipos de planos', async () => {
      // Arrange - Plano anual
      const annualPlan: Payment['plan'] = {
        name: 'Plano Anual',
        amount: 299.9,
        interval: 'yearly',
        installments: 12,
        trialPeriod: 30,
      };

      const options = {
        userId: mockUserId,
        plan: annualPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação
      result.current.mutate(mockPaymentValues);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que plano correto foi passado
      expect(buildPaymentPayload).toHaveBeenCalledWith(
        mockPaymentValues,
        mockUserId,
        annualPlan
      );
    });

    it('deve lidar com dados de entrada vazios', async () => {
      // Arrange - Dados mínimos
      const minimalValues = {
        cardNumber: '',
        holder: '',
        expirationDate: '',
        securityCode: '',
        email: '',
        phone: '',
        cpf_cnpj: '',
        address: {
          street: '',
          number: '',
          zipCode: '',
          city: '',
          state: '',
          country: '',
        },
      };

      const options = {
        userId: mockUserId,
        plan: mockPlan,
      };

      const { result } = renderHook(() => useProcessPayment(options), {
        wrapper: createWrapper(),
      });

      // Act - Executar mutação com dados vazios
      result.current.mutate(minimalValues);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que função utilitária foi chamada
      expect(buildPaymentPayload).toHaveBeenCalledWith(
        minimalValues,
        mockUserId,
        mockPlan
      );
    });
  });
});
