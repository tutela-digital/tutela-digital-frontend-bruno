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

function useUserStatus() {
  const setDecodedToken = useDecodedToken(state => state.setDecodedToken);
  const { resendActivateEmail } = useResendActivateEmail();

  const validateToken = (token: string): boolean => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);

      switch (decodedToken.status) {
        case 'ACTIVE':
          setDecodedToken(decodedToken); // Armazena o token decodificado no zustand
          return true;

        case 'INACTIVE':
          showModalUserStatus({
            title: 'Usuário inativo',
            description:
              'Seu usuário está inativo. Entre em contato com o suporte para mais informações.',
          });
          return false;

        case 'PENDING':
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

        default:
          return false;
      }
    } catch (error) {
      console.error('Error validating token:', error);
      return false;
    }
  };

  return { validateToken };
}

export default useUserStatus;
