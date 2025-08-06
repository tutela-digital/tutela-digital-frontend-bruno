import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Step } from '@/features/Register/hooks/useWizard';

import { showModalAppointment } from '../components/ModalAppointment';
import { showModalUserStatus } from '../components/ModalUserStatus';
import { showTemporaryLoginModal } from '../components/TemporaryLoginModal';

import useStageRegister, {
  getStageRegisterStatus,
  getStageStep,
} from './useStageRegister';
import { DecodedToken } from './useUserStatus';

// Mocks
vi.mock('../components/ModalAppointment', () => ({
  showModalAppointment: vi.fn(),
}));

vi.mock('../components/ModalUserStatus', () => ({
  showModalUserStatus: vi.fn(),
}));

vi.mock('../components/TemporaryLoginModal', () => ({
  showTemporaryLoginModal: vi.fn(),
}));

const setUserIdMock = vi.fn();
vi.mock('@/features/Register/hooks/useWizard', () => ({
  default: () => ({
    setUserId: setUserIdMock,
  }),
  Step: {
    PLANO: 'plano',
    CERTIFICADO: 'certificado',
    AGENDAMENTO: 'agendamento',
  },
}));

// Token base para testes
const BASE_TOKEN: DecodedToken = {
  iss: 'test-issuer',
  sub: 'test-subject',
  upn: 'test@example.com',
  groups: [],
  exp: Date.now() + 3600000, // 1 hora no futuro
  status: 'ACTIVE',
  stage_register: 'REGISTERED',
  user_id: 'test-user-123',
  phone_mask: '+55 (11) 99999-9999',
  iat: Date.now(),
  jti: 'test-jti',
};

// Tokens para diferentes estágios
const REGISTERED_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'REGISTERED',
};

const PAID_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'PAID',
};

const CERTIFICATE_ADDED_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'CERTIFICATE_ADDED',
};

const COMPLETED_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'COMPLETED',
};

const SCHEDULED_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'SCHEDULED',
};

const UNKNOWN_STAGE_TOKEN: DecodedToken = {
  ...BASE_TOKEN,
  stage_register: 'UNKNOWN_STAGE',
};

// Mock do jwt-decode
vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn((token: string) => {
    switch (token) {
      case 'registered':
        return REGISTERED_TOKEN;
      case 'paid':
        return PAID_TOKEN;
      case 'certificate-added':
        return CERTIFICATE_ADDED_TOKEN;
      case 'completed':
        return COMPLETED_TOKEN;
      case 'scheduled':
        return SCHEDULED_TOKEN;
      case 'unknown':
        return UNKNOWN_STAGE_TOKEN;
      case 'invalid':
        throw new Error('Invalid token');
      default:
        throw new Error('Token not found');
    }
  }),
}));

describe('useStageRegister', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getStageRegisterStatus', () => {
    test('deve decodificar token válido e retornar DecodedToken', () => {
      const result = getStageRegisterStatus('registered');
      expect(result).toEqual(REGISTERED_TOKEN);
    });

    test('deve retornar null para token inválido', () => {
      const result = getStageRegisterStatus('invalid');
      expect(result).toBeNull();
    });

    test('deve logar erro no console para token inválido', () => {
      const consoleSpy = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {});
      getStageRegisterStatus('invalid');
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error decoding token:',
        expect.any(Error)
      );
      consoleSpy.mockRestore();
    });
  });

  describe('getStageStep', () => {
    test('deve retornar Step.PLANO para stage_register REGISTERED', () => {
      const result = getStageStep(REGISTERED_TOKEN);
      expect(result).toBe(Step.PLANO);
    });

    test('deve retornar Step.CERTIFICADO para stage_register PAID', () => {
      const result = getStageStep(PAID_TOKEN);
      expect(result).toBe(Step.CERTIFICADO);
    });

    test('deve retornar Step.AGENDAMENTO para stage_register CERTIFICATE_ADDED', () => {
      const result = getStageStep(CERTIFICATE_ADDED_TOKEN);
      expect(result).toBe(Step.AGENDAMENTO);
    });

    test('deve retornar undefined para stage_register desconhecido', () => {
      const result = getStageStep(UNKNOWN_STAGE_TOKEN);
      expect(result).toBeUndefined();
    });
  });

  describe('validateStage', () => {
    test('deve retornar true para stage COMPLETED', () => {
      const { validateStage } = useStageRegister();
      const result = validateStage('completed');
      expect(result).toBe(true);
      expect(showModalAppointment).not.toHaveBeenCalled();
      expect(showModalUserStatus).not.toHaveBeenCalled();
    });

    test('deve mostrar modal de agendamento para stage SCHEDULED', () => {
      const { validateStage } = useStageRegister();
      const result = validateStage('scheduled');
      expect(result).toBe(false);
      expect(showModalAppointment).toHaveBeenCalledWith({
        userId: SCHEDULED_TOKEN.user_id,
      });
      expect(showModalUserStatus).not.toHaveBeenCalled();
    });

    test('deve mostrar modal de status incompleto para stages não finalizados', () => {
      const { validateStage } = useStageRegister();
      const result = validateStage('registered');
      expect(result).toBe(false);
      expect(showModalUserStatus).toHaveBeenCalledWith({
        title: 'Cadastro de usuário incompleto',
        description:
          'Seu cadastro está incompleto. Após fechar o modal, você será redirecionado para a página de continuação do cadastro.',
        action: showTemporaryLoginModal,
      });
      expect(showModalAppointment).not.toHaveBeenCalled();
    });

    test('deve retornar false para token inválido', () => {
      const { validateStage } = useStageRegister();
      const result = validateStage('invalid');
      expect(result).toBe(false);
      expect(showModalAppointment).not.toHaveBeenCalled();
      expect(showModalUserStatus).not.toHaveBeenCalled();
    });

    test('deve mostrar modal de status incompleto para stage desconhecido', () => {
      const { validateStage } = useStageRegister();
      const result = validateStage('unknown');
      expect(result).toBe(false);
      expect(showModalUserStatus).toHaveBeenCalledWith({
        title: 'Cadastro de usuário incompleto',
        description:
          'Seu cadastro está incompleto. Após fechar o modal, você será redirecionado para a página de continuação do cadastro.',
        action: showTemporaryLoginModal,
      });
    });
  });

  describe('getStage', () => {
    test('deve retornar step correto e setar userId para token válido', () => {
      const { getStage } = useStageRegister();
      const result = getStage('registered');
      expect(result).toBe(Step.PLANO);
      expect(setUserIdMock).toHaveBeenCalledWith(REGISTERED_TOKEN.user_id);
    });

    test('deve retornar step correto para stage PAID', () => {
      const { getStage } = useStageRegister();
      const result = getStage('paid');
      expect(result).toBe(Step.CERTIFICADO);
      expect(setUserIdMock).toHaveBeenCalledWith(PAID_TOKEN.user_id);
    });

    test('deve retornar step correto para stage CERTIFICATE_ADDED', () => {
      const { getStage } = useStageRegister();
      const result = getStage('certificate-added');
      expect(result).toBe(Step.AGENDAMENTO);
      expect(setUserIdMock).toHaveBeenCalledWith(
        CERTIFICATE_ADDED_TOKEN.user_id
      );
    });

    test('deve retornar undefined para token inválido', () => {
      const { getStage } = useStageRegister();
      const result = getStage('invalid');
      expect(result).toBeUndefined();
      expect(setUserIdMock).not.toHaveBeenCalled();
    });

    test('deve retornar undefined para stage desconhecido mas ainda setar userId', () => {
      const { getStage } = useStageRegister();
      const result = getStage('unknown');
      expect(result).toBeUndefined();
      expect(setUserIdMock).toHaveBeenCalledWith(UNKNOWN_STAGE_TOKEN.user_id);
    });

    test('deve retornar undefined para stage COMPLETED', () => {
      const { getStage } = useStageRegister();
      const result = getStage('completed');
      expect(result).toBeUndefined();
      expect(setUserIdMock).toHaveBeenCalledWith(COMPLETED_TOKEN.user_id);
    });
  });
});
