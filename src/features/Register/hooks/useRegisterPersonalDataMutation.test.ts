import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import userApi from '@/services/userApi';

import { TermsData } from '../stores/useTermsStore';
import { transformPersonalDataForAPI } from '../utils/personalDataUtils';

import { useRegisterPersonalDataMutation } from './useRegisterPersonalDataMutation';

// Mocks das dependências externas
vi.mock('@/services/userApi');
vi.mock('../utils/personalDataUtils');

describe('useRegisterPersonalDataMutation', () => {
  // Arrange - Preparação dos mocks e dados de teste
  let queryClient: QueryClient;
  const mockOnSuccess = vi.fn();
  const mockOnError = vi.fn();
  const mockEmail = 'usuario@exemplo.com';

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

  const mockTransformedData = {
    name: 'João Silva Santos',
    cpf_cnpj: '12345678901',
    civil_state: 'Solteiro',
    profession: 'Desenvolvedor',
    phone: '11999999999',
    birth_date: '1990-03-15',
    email: mockEmail,
    cnpj: false,
    accept_use_terms: mockPersonalData.accept_use_terms,
  };

  const mockApiResponse = {
    data: {
      id: 'user-123',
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
    (userApi.post as Mock).mockResolvedValue(mockApiResponse);
    (transformPersonalDataForAPI as Mock).mockReturnValue(mockTransformedData);
  });

  describe('Configuração do Hook', () => {
    it('deve retornar instância de mutation corretamente configurada', () => {
      // Arrange - Opções do hook
      const options = {
        email: mockEmail,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      // Act - Renderizar o hook
      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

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
        email: mockEmail,
      };

      // Act - Renderizar o hook sem callbacks
      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Assert - Verificar que funciona sem callbacks
      expect(result.current).toBeDefined();
      expect(typeof result.current.mutate).toBe('function');
    });
  });

  describe('Registro de Dados Pessoais', () => {
    it('deve registrar dados pessoais com sucesso', async () => {
      // Arrange - Configurar hook com callback de sucesso
      const options = {
        email: mockEmail,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação
      result.current.mutate(mockPersonalData);

      // Assert - Aguardar conclusão da mutação
      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Verificar chamadas corretas
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        mockPersonalData,
        mockEmail
      );

      expect(userApi.post).toHaveBeenCalledWith(
        '/users/register',
        mockTransformedData
      );

      expect(result.current.data).toEqual(mockApiResponse.data);
      expect(mockOnSuccess).toHaveBeenCalledWith(
        mockApiResponse.data,
        mockPersonalData,
        undefined
      );
      expect(mockOnError).not.toHaveBeenCalled();
    });

    it('deve lidar com erro de registro', async () => {
      // Arrange - Configurar erro na API
      const mockError = new Error('Erro de registro');
      (userApi.post as Mock).mockRejectedValue(mockError);

      const options = {
        email: mockEmail,
        onSuccess: mockOnSuccess,
        onError: mockOnError,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação que falhará
      result.current.mutate(mockPersonalData);

      // Assert - Aguardar erro
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // Verificar que callbacks corretos foram chamados
      expect(result.current.error).toEqual(mockError);
      expect(mockOnError).toHaveBeenCalledWith(
        mockError,
        mockPersonalData,
        undefined
      );
      expect(mockOnSuccess).not.toHaveBeenCalled();
    });

    it('deve usar mutateAsync corretamente', async () => {
      // Arrange
      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Usar mutateAsync
      const response = await result.current.mutateAsync(mockPersonalData);

      // Assert - Verificar resposta
      expect(response).toEqual(mockApiResponse.data);
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        mockPersonalData,
        mockEmail
      );
    });
  });

  describe('Integração com API', () => {
    it('deve enviar dados transformados para endpoint correto', async () => {
      // Arrange
      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação
      result.current.mutate(mockPersonalData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar endpoint e dados
      expect(userApi.post).toHaveBeenCalledWith(
        '/users/register',
        mockTransformedData
      );
    });

    it('deve usar email correto na transformação', async () => {
      // Arrange - Email customizado
      const customEmail = 'custom@exemplo.com';
      const options = {
        email: customEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação
      result.current.mutate(mockPersonalData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar email na transformação
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        mockPersonalData,
        customEmail
      );
    });
  });

  describe('Tratamento de Dados CNPJ', () => {
    it('deve processar dados de CNPJ corretamente', async () => {
      // Arrange - Dados com CNPJ
      const cnpjData = {
        ...mockPersonalData,
        cpf_cnpj: '12345678000195',
        company_name: 'Empresa LTDA',
      };

      const transformedCnpjData = {
        ...mockTransformedData,
        cpf_cnpj: '12345678000195',
        cnpj: true,
        company_name: 'Empresa LTDA',
      };

      (transformPersonalDataForAPI as Mock).mockReturnValue(
        transformedCnpjData
      );

      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação com CNPJ
      result.current.mutate(cnpjData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar transformação CNPJ
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        cnpjData,
        mockEmail
      );
    });
  });

  describe('Termos de Uso', () => {
    it('deve incluir termos de uso nos dados', async () => {
      // Arrange - Dados com múltiplos termos
      const multipleTermsData = {
        ...mockPersonalData,
        accept_use_terms: [
          {
            browser: 'Chrome',
            so: 'Windows',
            latitude: -23.5505,
            longitude: -46.6333,
            checkbox_type: 'privacy_policy',
          },
          {
            browser: 'Chrome',
            so: 'Windows',
            latitude: -23.5505,
            longitude: -46.6333,
            checkbox_type: 'terms_of_service',
          },
        ] as TermsData[],
      };

      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação
      result.current.mutate(multipleTermsData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar inclusão dos termos
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        multipleTermsData,
        mockEmail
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

      (userApi.post as Mock).mockReturnValue(delayedPromise);

      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Assert - Estado inicial
      expect(result.current.isPending).toBe(false);
      expect(result.current.isIdle).toBe(true);

      // Act - Iniciar mutação
      result.current.mutate(mockPersonalData);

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

  describe('Casos Edge', () => {
    it('deve lidar com email vazio', async () => {
      // Arrange - Email vazio
      const options = {
        email: '',
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação
      result.current.mutate(mockPersonalData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que foi chamado com email vazio
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        mockPersonalData,
        ''
      );
    });

    it('deve lidar com dados pessoais mínimos', async () => {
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

      const options = {
        email: mockEmail,
      };

      const { result } = renderHook(
        () => useRegisterPersonalDataMutation(options),
        {
          wrapper: createWrapper(),
        }
      );

      // Act - Executar mutação com dados mínimos
      result.current.mutate(minimalData);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      // Assert - Verificar que função utilitária foi chamada
      expect(transformPersonalDataForAPI).toHaveBeenCalledWith(
        minimalData,
        mockEmail
      );
    });
  });
});
