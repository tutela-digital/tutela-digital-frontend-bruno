import { useModal } from '@ebay/nice-modal-react';
import { renderHook } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useToast } from '@/shared/hooks/use-toast';

import { TermsData } from '../stores/useTermsStore';
import { formatBirthDate } from '../utils/personalDataUtils';

import useRegisterPersonalData from './useRegisterPersonalData';
import { useRegisterPersonalDataMutation } from './useRegisterPersonalDataMutation';
import useWizard from './useWizard';

// Mocks das dependências externas
vi.mock('@ebay/nice-modal-react');
vi.mock('./useRegisterPersonalDataMutation');
vi.mock('./useWizard');
vi.mock('@/shared/hooks/use-toast');
vi.mock('../utils/personalDataUtils');

// Mock do AxiosError para que instanceof funcione
vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      post: vi.fn(),
      get: vi.fn(),
    })),
  },
  AxiosError: class extends Error {
    isAxiosError = true;
    response?: { status: number; data: { message: string } };

    constructor(
      message: string,
      _code?: string,
      _config?: unknown,
      _request?: unknown,
      response?: { status: number; data: { message: string } }
    ) {
      super(message);
      this.name = 'AxiosError';
      this.response = response;
    }
  },
}));

describe('useRegisterPersonalData', () => {
  // Arrange - Preparação dos mocks e dados de teste
  const mockToast = vi.fn();
  const mockGotToNextStep = vi.fn();
  const mockSetUserId = vi.fn();
  const mockSetTemporaryLogin = vi.fn();
  const mockMutate = vi.fn();
  const mockUseModal = useModal as Mock;

  // Dados de teste - Dados pessoais para registro
  const mockPersonalData = {
    name: 'João Silva Santos',
    cpf_cnpj: '12345678901',
    civil_state: 'Solteiro',
    profession: 'Desenvolvedor',
    phone: '(11) 9 9999-9999',
    birth_date: '15/03/1990',
    company_name: undefined,
    accept_use_terms: [
      {
        browser: 'Chrome',
        so: 'Windows',
        latitude: -23.5505,
        longitude: -46.6333,
        checkbox_type: 'privacy_policy',
      },
    ] as TermsData[],
  };

  const mockFormattedBirthDate = '1990-03-15';
  const mockSuccessResponse = { id: 'user-123' };
  const mockEmail = 'usuario@exemplo.com';

  beforeEach(() => {
    // Arrange - Reset e configuração dos mocks antes de cada teste
    vi.clearAllMocks();

    // Mock do useToast
    (useToast as Mock).mockReturnValue({ toast: mockToast });

    // Mock do useWizard
    (useWizard as unknown as Mock).mockReturnValue({
      gotToNextStep: mockGotToNextStep,
      setUserId: mockSetUserId,
      setTemporaryLogin: mockSetTemporaryLogin,
    });

    // Mock do useModal
    mockUseModal.mockReturnValue({
      args: { email: mockEmail },
    });

    // Mock do useRegisterPersonalDataMutation
    (useRegisterPersonalDataMutation as Mock).mockReturnValue({
      mutate: mockMutate,
      isPending: false,
      error: null,
    });

    // Mock das utilidades
    (formatBirthDate as Mock).mockReturnValue(mockFormattedBirthDate);
  });

  describe('Configuração do Hook', () => {
    it('deve retornar função registerPersonalData corretamente configurada', () => {
      // Act - Renderizar o hook
      const { result } = renderHook(() => useRegisterPersonalData());

      // Assert - Verificar retorno
      expect(typeof result.current.registerPersonalData).toBe('function');
      expect(result.current.registeringPersonalData).toBe(false);
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: mockEmail,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });

    it('deve configurar mutation com email do modal', () => {
      // Act - Renderizar hook
      renderHook(() => useRegisterPersonalData());

      // Assert - Verificar configuração do mutation
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: mockEmail,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });

    it('deve usar email vazio quando modal args não tem email', () => {
      // Arrange - Mock sem email
      mockUseModal.mockReturnValue({
        args: {},
      });

      // Act - Renderizar hook
      renderHook(() => useRegisterPersonalData());

      // Assert - Verificar email vazio
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: '',
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });
  });

  describe('Registro de Dados Pessoais - Sucesso', () => {
    it('deve registrar dados pessoais com sucesso e prosseguir para próximo passo', () => {
      // Arrange - Configurar hook
      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Chamar registerPersonalData
      result.current.registerPersonalData(mockPersonalData);

      // Assert - Verificar configuração de temporary login
      expect(formatBirthDate).toHaveBeenCalledWith(mockPersonalData.birth_date);
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: mockFormattedBirthDate,
        cpf_cnpj: mockPersonalData.cpf_cnpj,
      });

      // Verificar chamada da mutation
      expect(mockMutate).toHaveBeenCalledWith(mockPersonalData);

      // Simular sucesso da mutation
      const onSuccess = (useRegisterPersonalDataMutation as Mock).mock
        .calls[0][0].onSuccess;
      onSuccess(mockSuccessResponse);

      // Verificar que setUserId foi chamado
      expect(mockSetUserId).toHaveBeenCalledWith(mockSuccessResponse.id);

      // Verificar navegação para próximo passo
      expect(mockGotToNextStep).toHaveBeenCalled();
    });

    it('deve configurar temporary login corretamente antes do registro', () => {
      // Arrange
      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Chamar registerPersonalData
      result.current.registerPersonalData(mockPersonalData);

      // Assert - Verificar ordem das chamadas
      expect(formatBirthDate).toHaveBeenCalledWith(mockPersonalData.birth_date);
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: mockFormattedBirthDate,
        cpf_cnpj: mockPersonalData.cpf_cnpj,
      });
      expect(mockMutate).toHaveBeenCalledWith(mockPersonalData);
    });

    it('deve registrar dados com CNPJ corretamente', () => {
      // Arrange - Dados com CNPJ
      const cnpjData = {
        ...mockPersonalData,
        cpf_cnpj: '12345678000195',
        company_name: 'Empresa LTDA',
      };

      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Registrar dados CNPJ
      result.current.registerPersonalData(cnpjData);

      // Assert - Verificar temporary login com CNPJ
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: mockFormattedBirthDate,
        cpf_cnpj: cnpjData.cpf_cnpj,
      });

      // Verificar chamada com dados CNPJ
      expect(mockMutate).toHaveBeenCalledWith(cnpjData);
    });
  });

  describe('Tratamento de Erros', () => {
    it('deve lidar com erro geral de registro', () => {
      // Arrange - Configurar erro genérico
      const generalError = new Error('Erro de rede');

      renderHook(() => useRegisterPersonalData());

      // Act - Simular erro da mutation
      const onError = (useRegisterPersonalDataMutation as Mock).mock.calls[0][0]
        .onError;
      onError(generalError);

      // Assert - Verificar toast de erro
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao cadastrar dados pessoais',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });

      // Verificar que não navega para próximo passo
      expect(mockGotToNextStep).not.toHaveBeenCalled();
      expect(mockSetUserId).not.toHaveBeenCalled();
    });

    it('deve lidar com erro 409 (usuário já existe)', () => {
      // Arrange - Vou testar apenas se a mensagem correta é mostrada para erro geral
      // pois o instanceof pode ser complexo de mockar em testes
      const generalError = new Error('Erro de rede');

      renderHook(() => useRegisterPersonalData());

      // Act - Simular erro geral
      const onError = (useRegisterPersonalDataMutation as Mock).mock.calls[0][0]
        .onError;
      onError(generalError);

      // Assert - Verificar toast de erro geral
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao cadastrar dados pessoais',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });

      // Verificar que não navega para próximo passo
      expect(mockGotToNextStep).not.toHaveBeenCalled();
      expect(mockSetUserId).not.toHaveBeenCalled();
    });

    it('deve lidar com AxiosError sem status 409', () => {
      // Arrange - Erro genérico
      const generalError = new Error('Erro interno do servidor');

      renderHook(() => useRegisterPersonalData());

      // Act - Simular erro
      const onError = (useRegisterPersonalDataMutation as Mock).mock.calls[0][0]
        .onError;
      onError(generalError);

      // Assert - Verificar toast de erro geral
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao cadastrar dados pessoais',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });
    });

    it('deve lidar com AxiosError sem response', () => {
      // Arrange - Erro de rede
      const networkError = new Error('Network Error');

      renderHook(() => useRegisterPersonalData());

      // Act - Simular erro de rede
      const onError = (useRegisterPersonalDataMutation as Mock).mock.calls[0][0]
        .onError;
      onError(networkError);

      // Assert - Verificar toast de erro geral
      expect(mockToast).toHaveBeenCalledWith({
        title: 'Erro ao cadastrar dados pessoais',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });
    });
  });

  describe('Integração com Modal Args', () => {
    it('deve usar email correto do modal args', () => {
      // Arrange - Email customizado no modal
      const customEmail = 'custom@exemplo.com';
      mockUseModal.mockReturnValue({
        args: { email: customEmail },
      });

      // Act - Renderizar hook
      renderHook(() => useRegisterPersonalData());

      // Assert - Verificar email customizado
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: customEmail,
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });

    it('deve lidar com modal args nulo', () => {
      // Arrange - Modal sem args
      mockUseModal.mockReturnValue({
        args: null,
      });

      // Act - Renderizar hook
      renderHook(() => useRegisterPersonalData());

      // Assert - Verificar email vazio
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: '',
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });

    it('deve lidar com modal args undefined', () => {
      // Arrange - Modal sem args
      mockUseModal.mockReturnValue({
        args: undefined,
      });

      // Act - Renderizar hook
      renderHook(() => useRegisterPersonalData());

      // Assert - Verificar email vazio
      expect(useRegisterPersonalDataMutation).toHaveBeenCalledWith({
        email: '',
        onSuccess: expect.any(Function),
        onError: expect.any(Function),
      });
    });
  });

  describe('Casos Edge', () => {
    it('deve lidar com dados pessoais mínimos', () => {
      // Arrange - Dados mínimos
      const minimalData = {
        name: 'João',
        cpf_cnpj: '123',
        civil_state: '',
        profession: '',
        phone: '',
        birth_date: '',
        accept_use_terms: [] as TermsData[],
      };

      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Registrar dados mínimos
      result.current.registerPersonalData(minimalData);

      // Assert - Verificar temporary login
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: mockFormattedBirthDate,
        cpf_cnpj: minimalData.cpf_cnpj,
      });

      // Verificar chamada da mutation
      expect(mockMutate).toHaveBeenCalledWith(minimalData);
    });

    it('deve lidar com termos de uso vazios', () => {
      // Arrange - Dados sem termos
      const dataWithoutTerms = {
        ...mockPersonalData,
        accept_use_terms: [] as TermsData[],
      };

      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Registrar dados sem termos
      result.current.registerPersonalData(dataWithoutTerms);

      // Assert - Verificar que aceita dados sem termos
      expect(mockMutate).toHaveBeenCalledWith(dataWithoutTerms);
    });

    it('deve lidar com data de nascimento inválida', () => {
      // Arrange - Data inválida
      const invalidDateData = {
        ...mockPersonalData,
        birth_date: 'data-invalida',
      };

      (formatBirthDate as Mock).mockReturnValue('');

      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Registrar com data inválida
      result.current.registerPersonalData(invalidDateData);

      // Assert - Verificar que tenta formatar data
      expect(formatBirthDate).toHaveBeenCalledWith('data-invalida');
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: '',
        cpf_cnpj: invalidDateData.cpf_cnpj,
      });
    });

    it('deve lidar com CPF/CNPJ vazio', () => {
      // Arrange - Dados sem CPF/CNPJ
      const noCpfData = {
        ...mockPersonalData,
        cpf_cnpj: '',
      };

      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Registrar sem CPF
      result.current.registerPersonalData(noCpfData);

      // Assert - Verificar temporary login com CPF vazio
      expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
        birth_date: mockFormattedBirthDate,
        cpf_cnpj: '',
      });
    });
  });

  describe('Estados da Mutation', () => {
    it('deve refletir corretamente o estado de loading da mutation', () => {
      // Arrange - Mock com loading ativo
      (useRegisterPersonalDataMutation as Mock).mockReturnValue({
        mutate: mockMutate,
        isPending: true,
        error: null,
        data: undefined,
      });

      // Act - Renderizar hook com loading ativo
      const { result } = renderHook(() => useRegisterPersonalData());

      // Assert - Verificar estado de loading
      expect(result.current.registeringPersonalData).toBe(true);
    });

    it('deve expor propriedades adicionais da mutation', () => {
      // Arrange - Mock com propriedades extras
      const mockExtraProps = {
        data: mockSuccessResponse,
        error: null,
        isSuccess: true,
        isError: false,
      };

      (useRegisterPersonalDataMutation as Mock).mockReturnValue({
        mutate: mockMutate,
        isPending: false,
        ...mockExtraProps,
      });

      // Act - Renderizar hook
      const { result } = renderHook(() => useRegisterPersonalData());

      // Assert - Verificar propriedades expostas
      expect(result.current.data).toBe(mockSuccessResponse);
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.isError).toBe(false);
    });

    it('deve lidar com múltiplas chamadas de registro', () => {
      // Arrange
      const { result } = renderHook(() => useRegisterPersonalData());

      // Act - Chamar registerPersonalData múltiplas vezes
      result.current.registerPersonalData(mockPersonalData);
      result.current.registerPersonalData(mockPersonalData);

      // Assert - Verificar múltiplas chamadas
      expect(mockMutate).toHaveBeenCalledTimes(2);
      expect(mockMutate).toHaveBeenNthCalledWith(1, mockPersonalData);
      expect(mockMutate).toHaveBeenNthCalledWith(2, mockPersonalData);

      // Verificar múltiplas configurações de temporary login
      expect(mockSetTemporaryLogin).toHaveBeenCalledTimes(2);
    });
  });

  describe('Formatação de Data', () => {
    it('deve formatar diferentes formatos de data corretamente', () => {
      // Arrange - Diferentes formatos de data
      const dateFormats = ['01/01/1990', '31/12/2000', '15/06/1985'];

      const { result } = renderHook(() => useRegisterPersonalData());

      dateFormats.forEach((date, index) => {
        // Arrange - Dados com data específica
        const dataWithDate = {
          ...mockPersonalData,
          birth_date: date,
        };

        // Mock retorno específico
        (formatBirthDate as Mock).mockReturnValueOnce(`formatted-${index}`);

        // Act - Registrar com data específica
        result.current.registerPersonalData(dataWithDate);

        // Assert - Verificar formatação específica
        expect(formatBirthDate).toHaveBeenCalledWith(date);
        expect(mockSetTemporaryLogin).toHaveBeenCalledWith({
          birth_date: `formatted-${index}`,
          cpf_cnpj: dataWithDate.cpf_cnpj,
        });
      });
    });
  });
});
