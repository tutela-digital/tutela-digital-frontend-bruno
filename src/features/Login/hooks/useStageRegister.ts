import { jwtDecode } from 'jwt-decode';
import { showModalUserStatus } from '../components/ModalUserStatus';
import { DecodedToken } from './useUserStatus';
import { showTemporaryLoginModal } from '../components/TemporaryLoginModal';

function useStageRegister() {
  const validateStage = (token: string): boolean => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      switch (decodedToken.stage_register) {
        case 'COMPLETED':
          return true;

        default:
          showModalUserStatus({
            title: 'Cadastro de usuário incompleto',
            description:
              'Seu cadastro está incompleto. Após fechar o modal, você será redirecionado para a página de continuação do cadastro.',
            action: showTemporaryLoginModal,
          });
          return false;
      }
    } catch (error) {
      console.error('Error validating token:', error);
      return false;
    }
  };

  return { validateStage };
}

export default useStageRegister;
