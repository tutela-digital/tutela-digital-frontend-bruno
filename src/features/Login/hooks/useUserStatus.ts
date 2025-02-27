import { jwtDecode } from 'jwt-decode';
import { showModalUserStatus } from '../components/ModalUserStatus';

interface DecodedToken {
  iss: string;
  sub: string;
  upn: string;
  groups: string[];
  exp: number;
  status: string;
  stage_register: string;
  user_id: string;
  iat: number;
  jti: string;
}

function useUserStatus() {
  const validateToken = (token: string): boolean => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      switch (decodedToken.status) {
        case 'ACTIVE':
          return true;

        case 'INACTIVE':
          // Wait for modal to resolve before returning
          showModalUserStatus({
            title: 'Usuário inativo',
            description:
              'Seu usuário está inativo. Entre em contato com o suporte para mais informações.',
          });
          return false;

        case 'PENDING':
          // Wait for modal to resolve before returning
          showModalUserStatus({
            title: 'Usuário pendente',
            description:
              'Conta não verificada, verifique o email para validar sua conta.',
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
