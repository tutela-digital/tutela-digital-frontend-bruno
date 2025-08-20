import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalRegister } from '@/features/Register/components/ModalRegister';
import userApi from '@/services/userApi';
import { act, renderHook, waitFor } from '@/test/test-utils';

import { showModalUserStatus } from '../components/ModalUserStatus';

import {
  temporaryLoginSchema,
  useTemporaryLoginModal,
} from './useTemporaryLoginModal';

// Mocks
vi.mock('@/services/userApi');
vi.mock('@/features/Register/components/ModalRegister', () => ({
  showModalRegister: vi.fn(),
}));
vi.mock('../components/ModalUserStatus', () => ({
  showModalUserStatus: vi.fn(),
}));

const mockToast = vi.fn();
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast }),
}));

const mockSetToken = vi.fn();
const mockSetTemporaryLogin = vi.fn();
const mockGetStage = vi.fn();

vi.mock('@/features/Register/hooks/useAuth', () => ({
  __esModule: true,
  default: vi.fn(fn =>
    fn({
      setToken: mockSetToken,
    })
  ),
}));

vi.mock('@/features/Register/hooks/useWizard', () => ({
  __esModule: true,
  default: () => ({
    setTemporaryLogin: mockSetTemporaryLogin,
  }),
}));

vi.mock('./useStageRegister', () => ({
  __esModule: true,
  default: () => ({
    getStage: mockGetStage,
  }),
}));

describe('useTemporaryLoginModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('temporaryLoginSchema', () => {
    test('deve validar dados válidos corretamente', () => {
      const validData = {
        cpf_cnpj: '11144477735', // CPF válido
        birth_date: '01/01/1990',
      };

      const result = temporaryLoginSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    test('deve rejeitar CPF/CNPJ inválido', () => {
      const invalidData = {
        cpf_cnpj: '123',
        birth_date: '01/01/1990',
      };

      const result = temporaryLoginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    test('deve rejeitar data de nascimento inválida', () => {
      const invalidData = {
        cpf_cnpj: '12345678900',
        birth_date: '01/01/2020', // Menor de idade
      };

      const result = temporaryLoginSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('useTemporaryLoginModal hook', () => {
    test('deve retornar form, isPending e handleSubmit', () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      expect(result.current.form).toBeDefined();
      expect(result.current.isPending).toBe(false);
      expect(typeof result.current.handleSubmit).toBe('function');
    });

    test('deve configurar form com resolver zodResolver', () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      const { form } = result.current;
      expect(form.getValues()).toEqual({});
      expect(form.formState.isValid).toBe(false);
    });
  });

  describe('handleSubmit - sucesso', () => {
    const mockData = {
      cpf_cnpj: '11144477735', // CPF válido
      birth_date: '01/01/1990',
    };

    const mockToken = 'mock-token-123';
    const mockStage = 'plano';

    beforeEach(() => {
      vi.mocked(userApi.post).mockResolvedValue({
        data: { token: mockToken },
      });
      mockGetStage.mockReturnValue(mockStage);
    });

    test('deve formatar data e fazer requisição corretamente', async () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(userApi.post).toHaveBeenCalledWith('/users/temporary-login', {
          cpf_cnpj: '11144477735', // CPF válido
          birth_date: '1990-01-01', // Data formatada invertida
        });
      });
    });

    test('deve setar token e dados temporários após sucesso', async () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(mockSetToken).toHaveBeenCalledWith(mockToken);
        expect(mockSetTemporaryLogin).toHaveBeenCalledWith(mockData);
      });
    });

    test('deve chamar onSuccess quando fornecido', async () => {
      const onSuccess = vi.fn();
      const { result } = renderHook(() => useTemporaryLoginModal(onSuccess), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalled();
      });
    });

    test('deve mostrar modal de cadastro quando há stage', async () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(showModalRegister).toHaveBeenCalledWith({
          continuation: mockStage,
        });
      });
    });

    test('deve mostrar modal de status quando não há stage', async () => {
      mockGetStage.mockReturnValue(null); // Sem stage (cadastro completo)

      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(showModalUserStatus).toHaveBeenCalledWith({
          title: 'Cadastro Completo',
          description:
            'Seu cadastro está completo ou aguardando reunião com o cartório, tente fazer login com seu certificado digital.',
        });
      });
    });
  });

  describe('handleSubmit - erro', () => {
    const mockData = {
      cpf_cnpj: '11144477735', // CPF válido
      birth_date: '01/01/1990',
    };

    beforeEach(() => {
      vi.mocked(userApi.post).mockRejectedValue(
        new Error('Erro na requisição')
      );
    });

    test('deve mostrar toast de erro', async () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(mockToast).toHaveBeenCalledWith({
          title: 'Erro ao tentar logar temporariamente',
          variant: 'destructive',
        });
      });
    });

    test('deve chamar onClose quando fornecido', async () => {
      const onClose = vi.fn();
      const { result } = renderHook(
        () => useTemporaryLoginModal(undefined, onClose),
        {
          withQueryClient: true,
        }
      );

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(onClose).toHaveBeenCalled();
      });
    });

    test('deve não chamar setToken nem setTemporaryLogin em caso de erro', async () => {
      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit(mockData);
      });

      await waitFor(() => {
        expect(mockToast).toHaveBeenCalled();
      });

      // Aguarda um pouco mais para garantir que as funções não foram chamadas
      await new Promise(resolve => setTimeout(resolve, 100));

      expect(mockSetToken).not.toHaveBeenCalled();
      expect(mockSetTemporaryLogin).not.toHaveBeenCalled();
    });
  });

  describe('isPending', () => {
    test('deve ser true durante requisição', async () => {
      // Mock para simular delay na requisição
      vi.mocked(userApi.post).mockImplementation(
        () =>
          new Promise(resolve =>
            setTimeout(() => resolve({ data: { token: 'mock' } }), 100)
          )
      );

      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      expect(result.current.isPending).toBe(false);

      act(() => {
        result.current.handleSubmit({
          cpf_cnpj: '11144477735', // CPF válido
          birth_date: '01/01/1990',
        });
      });

      // Durante a requisição
      await waitFor(() => {
        expect(result.current.isPending).toBe(true);
      });

      // Após completar
      await waitFor(
        () => {
          expect(result.current.isPending).toBe(false);
        },
        { timeout: 200 }
      );
    });
  });

  describe('integração com callbacks', () => {
    test('deve funcionar sem callbacks opcionais', async () => {
      vi.mocked(userApi.post).mockResolvedValue({
        data: { token: 'mock-token' },
      });
      mockGetStage.mockReturnValue('plano');

      const { result } = renderHook(() => useTemporaryLoginModal(), {
        withQueryClient: true,
      });

      await act(async () => {
        result.current.handleSubmit({
          cpf_cnpj: '12345678900',
          birth_date: '01/01/1990',
        });
      });

      // Não deve gerar erro
      await waitFor(() => {
        expect(showModalRegister).toHaveBeenCalled();
      });
    });

    test('deve chamar ambos callbacks quando fornecidos', async () => {
      const onSuccess = vi.fn();
      const onClose = vi.fn();

      vi.mocked(userApi.post).mockResolvedValue({
        data: { token: 'mock-token' },
      });
      mockGetStage.mockReturnValue('plano');

      const { result } = renderHook(
        () => useTemporaryLoginModal(onSuccess, onClose),
        {
          withQueryClient: true,
        }
      );

      await act(async () => {
        result.current.handleSubmit({
          cpf_cnpj: '12345678900',
          birth_date: '01/01/1990',
        });
      });

      await waitFor(() => {
        expect(onSuccess).toHaveBeenCalled();
        expect(onClose).not.toHaveBeenCalled(); // onClose só é chamado em erro
      });
    });
  });
});
