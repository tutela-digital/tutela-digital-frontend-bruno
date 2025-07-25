import { act, renderHook } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useToast } from '@/shared/hooks/use-toast';

import { Plan, PlanGroup } from '../types';
import { validatePlanSelection } from '../validators';

import useGetPlans from './useGetPlans';
import { usePlanSelection } from './usePlanSelection';
import useWizard from './useWizard';

// Mocks das dependências externas
vi.mock('@/shared/hooks/use-toast');
vi.mock('./useGetPlans');
vi.mock('./useWizard');
vi.mock('../validators');

// Mock do window.open para testes de WhatsApp
Object.defineProperty(window, 'open', {
  value: vi.fn(),
  writable: true,
});

describe('usePlanSelection', () => {
  // Arrange - Preparação dos mocks e dados de teste
  const mockToast = vi.fn();
  const mockGotToNextStep = vi.fn();
  const mockSetPlanId = vi.fn();
  const mockSetPlan = vi.fn();

  // Dados de teste - Plano básico para testes
  const mockPlan: Plan = {
    id: '1',
    name: 'Plano Básico',
    amount: 29.9,
    interval: 'monthly',
    installments: 1,
    trialPeriod: 7,
  };

  const mockPlanGroups: PlanGroup[] = [
    {
      interval: 'monthly',
      plans: [mockPlan],
    },
  ];

  beforeEach(() => {
    // Arrange - Reset e configuração dos mocks antes de cada teste
    vi.clearAllMocks();

    // Configuração padrão dos hooks mockados
    (useToast as Mock).mockReturnValue({
      toast: mockToast,
    });

    (useWizard as unknown as Mock).mockReturnValue({
      gotToNextStep: mockGotToNextStep,
      setPlanId: mockSetPlanId,
      planId: undefined,
      setPlan: mockSetPlan,
      plan: undefined,
    });

    (useGetPlans as Mock).mockReturnValue({
      data: mockPlanGroups,
      isLoading: false,
      error: null,
    });

    (validatePlanSelection as Mock).mockReturnValue({
      valid: true,
    });
  });

  describe('Estado Inicial', () => {
    it('deve retornar o estado inicial corretamente', () => {
      // Arrange - Hook já configurado no beforeEach

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Verificar estado inicial
      expect(result.current.planGroups).toEqual(mockPlanGroups);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe(null);
      expect(result.current.plan).toBe(undefined);
      expect(result.current.planId).toBe(undefined);
      expect(result.current.activeTabIndex).toBe(0);
    });

    it('deve retornar estado de loading quando dados estão carregando', () => {
      // Arrange - Configurar estado de loading
      (useGetPlans as Mock).mockReturnValue({
        data: undefined,
        isLoading: true,
        error: null,
      });

      // Act - Renderizar o hook
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Verificar estado de loading
      expect(result.current.isLoading).toBe(true);
      expect(result.current.planGroups).toBe(undefined);
    });
  });

  describe('Seleção de Plano', () => {
    it('deve selecionar um plano corretamente', () => {
      // Arrange - Renderizar o hook
      const { result } = renderHook(() => usePlanSelection());

      // Act - Selecionar plano
      act(() => {
        result.current.handleSelectPlan(mockPlan);
      });

      // Assert - Verificar se plano foi selecionado
      expect(mockSetPlan).toHaveBeenCalledWith(mockPlan);
      expect(mockSetPlanId).toHaveBeenCalledWith(mockPlan.id);
    });

    it('deve lidar com seleção de plano com ID numérico', () => {
      // Arrange - Plano com ID numérico
      const planWithNumericId: Plan = {
        ...mockPlan,
        id: 123,
      };
      const { result } = renderHook(() => usePlanSelection());

      // Act - Selecionar plano com ID numérico
      act(() => {
        result.current.handleSelectPlan(planWithNumericId);
      });

      // Assert - Verificar se foi selecionado corretamente
      expect(mockSetPlan).toHaveBeenCalledWith(planWithNumericId);
      expect(mockSetPlanId).toHaveBeenCalledWith(123);
    });
  });

  describe('Submissão do Formulário', () => {
    it('deve submeter com sucesso quando plano está selecionado', () => {
      // Arrange - Configurar wizard com plano selecionado
      (useWizard as unknown as Mock).mockReturnValue({
        gotToNextStep: mockGotToNextStep,
        setPlanId: mockSetPlanId,
        planId: '1',
        setPlan: mockSetPlan,
        plan: mockPlan,
      });

      const { result } = renderHook(() => usePlanSelection());
      const mockEvent = {
        preventDefault: vi.fn(),
      } as unknown as React.FormEvent;

      // Act - Submeter formulário
      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      // Assert - Verificar submissão bem-sucedida
      expect(mockEvent.preventDefault).toHaveBeenCalled();
      expect(validatePlanSelection).toHaveBeenCalledWith('1');
      expect(mockGotToNextStep).toHaveBeenCalled();
      expect(mockToast).not.toHaveBeenCalled();
    });

    it('deve mostrar erro quando nenhum plano está selecionado', () => {
      // Arrange - Configurar validação com erro
      (validatePlanSelection as Mock).mockReturnValue({
        valid: false,
        title: 'Selecione um plano',
        description: 'Por favor, selecione um plano para continuar',
      });

      const { result } = renderHook(() => usePlanSelection());
      const mockEvent = {
        preventDefault: vi.fn(),
      } as unknown as React.FormEvent;

      // Act - Tentar submeter sem plano selecionado
      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      // Assert - Verificar erro exibido
      expect(mockEvent.preventDefault).toHaveBeenCalled();
      expect(validatePlanSelection).toHaveBeenCalledWith(undefined);
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Selecione um plano',
        description: 'Por favor, selecione um plano para continuar',
        variant: 'destructive',
      });
      expect(mockGotToNextStep).not.toHaveBeenCalled();
    });

    it('deve prevenir o comportamento padrão do formulário', () => {
      // Arrange
      const { result } = renderHook(() => usePlanSelection());
      const mockEvent = {
        preventDefault: vi.fn(),
      } as unknown as React.FormEvent;

      // Act - Submeter formulário
      act(() => {
        result.current.handleSubmit(mockEvent);
      });

      // Assert - Verificar preventDefault chamado
      expect(mockEvent.preventDefault).toHaveBeenCalled();
    });
  });

  describe('Contato WhatsApp', () => {
    it('deve abrir WhatsApp com mensagem correta', () => {
      // Arrange
      const { result } = renderHook(() => usePlanSelection());

      // Act - Acionar contato WhatsApp
      act(() => {
        result.current.handleWhatsAppContact();
      });

      // Assert - Verificar abertura do WhatsApp
      const expectedMessage = encodeURIComponent(
        'Olá! Gostaria de saber mais sobre os planos da Tutela Digital.'
      );
      const expectedUrl = `https://wa.me/5531975460050?text=${expectedMessage}`;

      expect(window.open).toHaveBeenCalledWith(expectedUrl, '_blank');
    });
  });

  describe('Navegação entre Abas', () => {
    it('deve atualizar o índice da aba ativa', () => {
      // Arrange
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Estado inicial
      expect(result.current.activeTabIndex).toBe(0);

      // Act - Alterar aba ativa
      act(() => {
        result.current.setActiveTabIndex(2);
      });

      // Assert - Verificar mudança de aba
      expect(result.current.activeTabIndex).toBe(2);
    });
  });

  describe('Tratamento de Erros', () => {
    it('deve mostrar toast de erro quando API falha', () => {
      // Arrange - Simular erro da API
      const mockError = new Error('API Error');

      (useGetPlans as Mock).mockReturnValue({
        data: undefined,
        isLoading: false,
        error: mockError,
      });

      // Act - Renderizar hook com erro
      renderHook(() => usePlanSelection());

      // Assert - Verificar toast de erro
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao carregar planos',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    });

    it('não deve mostrar toast de erro quando não há erro', () => {
      // Arrange - Estado normal sem erro (configurado no beforeEach)

      // Act - Renderizar hook
      renderHook(() => usePlanSelection());

      // Assert - Verificar que não houve toast de erro
      expect(mockToast).not.toHaveBeenCalled();
    });
  });

  describe('Integração com Dependências', () => {
    it('deve usar o estado atual do wizard corretamente', () => {
      // Arrange - Configurar wizard com estado existente
      const mockWizardState = {
        gotToNextStep: mockGotToNextStep,
        setPlanId: mockSetPlanId,
        planId: 'existing-plan-id',
        setPlan: mockSetPlan,
        plan: mockPlan,
      };

      (useWizard as unknown as Mock).mockReturnValue(mockWizardState);

      // Act - Renderizar hook
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Verificar estado do wizard
      expect(result.current.planId).toBe('existing-plan-id');
      expect(result.current.plan).toEqual(mockPlan);
    });

    it('deve lidar com grupos de planos vazios', () => {
      // Arrange - Configurar retorno vazio
      (useGetPlans as Mock).mockReturnValue({
        data: [],
        isLoading: false,
        error: null,
      });

      // Act - Renderizar hook
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Verificar tratamento de array vazio
      expect(result.current.planGroups).toEqual([]);
      expect(result.current.isLoading).toBe(false);
    });

    it('deve lidar com grupos de planos indefinidos', () => {
      // Arrange - Configurar retorno undefined
      (useGetPlans as Mock).mockReturnValue({
        data: undefined,
        isLoading: false,
        error: null,
      });

      // Act - Renderizar hook
      const { result } = renderHook(() => usePlanSelection());

      // Assert - Verificar tratamento de undefined
      expect(result.current.planGroups).toBe(undefined);
    });
  });
});
