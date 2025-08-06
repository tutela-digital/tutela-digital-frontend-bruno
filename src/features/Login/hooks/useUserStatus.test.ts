import { beforeEach, describe, expect, test, vi } from 'vitest';

import { showModalUserStatus } from '../components/ModalUserStatus';
import useUserStatus, { DecodedToken } from '../hooks/useUserStatus';

// Mocks
vi.mock('../components/ModalUserStatus', () => ({
  showModalUserStatus: vi.fn(),
}));
const setDecodedTokenMock = vi.fn();
const resendActivateEmailMock = vi.fn();
vi.mock('../hooks/useDecodedToken', () => ({
  useDecodedToken: () => setDecodedTokenMock,
}));
vi.mock('../hooks/useResendActivateEmail', () => ({
  useResendActivateEmail: () => ({
    resendActivateEmail: resendActivateEmailMock,
  }),
}));

const ACTIVE_TOKEN: DecodedToken = {
  iss: '',
  sub: '',
  upn: '',
  groups: [],
  exp: 0,
  status: 'ACTIVE',
  stage_register: '',
  user_id: '',
  phone_mask: '',
  iat: 0,
  jti: '',
};
const INACTIVE_TOKEN: DecodedToken = { ...ACTIVE_TOKEN, status: 'INACTIVE' };
const PENDING_TOKEN: DecodedToken = { ...ACTIVE_TOKEN, status: 'PENDING' };

vi.mock('jwt-decode', () => ({
  jwtDecode: vi.fn((token: string) => {
    if (token === 'active') return ACTIVE_TOKEN;
    if (token === 'inactive') return INACTIVE_TOKEN;
    if (token === 'pending') return PENDING_TOKEN;
    throw new Error('Invalid token');
  }),
}));

describe('useUserStatus', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve validar token ACTIVE e setar decodedToken', () => {
    const { validateToken } = useUserStatus();
    const result = validateToken('active');
    expect(result).toBe(true);
    expect(setDecodedTokenMock).toHaveBeenCalledWith(ACTIVE_TOKEN);
    expect(showModalUserStatus).not.toHaveBeenCalled();
  });

  test('deve mostrar modal para usuário INACTIVE', () => {
    const { validateToken } = useUserStatus();
    const result = validateToken('inactive');
    expect(result).toBe(false);
    expect(showModalUserStatus).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/inativo/i),
      })
    );
  });

  test('deve mostrar modal e permitir reenviar email para usuário PENDING', () => {
    const { validateToken } = useUserStatus();
    const result = validateToken('pending');
    expect(result).toBe(false);
    expect(showModalUserStatus).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/pendente/i),
        secondAction: expect.objectContaining({
          label: expect.stringMatching(/reenviar email/i),
        }),
      })
    );
    // Simula clique no botão de reenviar
    const mockFn = showModalUserStatus as unknown as {
      mock: { calls: Array<[unknown]> };
    };
    const call = mockFn.mock.calls[0][0] as {
      secondAction: { onClick: () => void };
    };
    call.secondAction.onClick();
    expect(resendActivateEmailMock).toHaveBeenCalled();
  });

  test('deve retornar false para token inválido', () => {
    const { validateToken } = useUserStatus();
    const result = validateToken('invalid');
    expect(result).toBe(false);
    expect(showModalUserStatus).not.toHaveBeenCalled();
  });
});
