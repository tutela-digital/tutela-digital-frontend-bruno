import { jwtDecode } from 'jwt-decode';

import { showModalUserStatus } from '../components/ModalUserStatus';

import { useDecodedToken } from './useDecodedToken';
import { useResendActivateEmail } from './useResendActivateEmail';

export interface DecodedToken {
  iss: string;
  sub: string;
  upn: string;
  groups: string[];
  exp: number;
  status: string;
  stage_register: string;
  user_id: string;
  phone_mask: string;
  iat: number;
  jti: string;
}

// Função pura para decodificar token
function decodeToken(token: string): DecodedToken | null {
  try {
    return jwtDecode<DecodedToken>(token);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}

// Funções puras para cada status
function handleActive(
  decodedToken: DecodedToken,
  setDecodedToken: (t: DecodedToken) => void
) {
  setDecodedToken(decodedToken);
  return true;
}

function handleInactive() {
  showModalUserStatus({
    title: 'Usuário inativo',
    description:
      'Seu usuário está inativo. Entre em contato com o suporte para mais informações.',
  });
  return false;
}

function handlePending(resendActivateEmail: () => void) {
  showModalUserStatus({
    title: 'Usuário pendente',
    description:
      'Conta não verificada, verifique o email para validar sua conta.',
    secondAction: {
      label: 'Reenviar email',
      onClick: () => resendActivateEmail(),
    },
  });
  return false;
}

function useUserStatus() {
  const setDecodedToken = useDecodedToken(state => state.setDecodedToken);
  const { resendActivateEmail } = useResendActivateEmail();

  const validateToken = (token: string): boolean => {
    const decodedToken = decodeToken(token);
    if (!decodedToken) return false;
    switch (decodedToken.status) {
      case 'ACTIVE':
        return handleActive(decodedToken, setDecodedToken);
      case 'INACTIVE':
        return handleInactive();
      case 'PENDING':
        return handlePending(resendActivateEmail);
      default:
        return false;
    }
  };

  return { validateToken };
}

export default useUserStatus;
