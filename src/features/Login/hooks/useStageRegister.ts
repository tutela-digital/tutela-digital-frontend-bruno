import { jwtDecode } from 'jwt-decode';

import useWizard, { Step } from '@/features/Register/hooks/useWizard';

import { showModalAppointment } from '../components/ModalAppointment';
import { showModalUserStatus } from '../components/ModalUserStatus';
import { showTemporaryLoginModal } from '../components/TemporaryLoginModal';

import { DecodedToken } from './useUserStatus';

function useStageRegister() {
  const { setUserId } = useWizard();

  const validateStage = (token: string): boolean => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      switch (decodedToken.stage_register) {
        case 'COMPLETED':
          return true;
        case 'SCHEDULED':
          showModalAppointment({
            userId: decodedToken.user_id,
          });
          return false;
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
  const getStage = (token: string): Step | undefined => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      setUserId(decodedToken.user_id);
      switch (decodedToken.stage_register) {
        case 'REGISTERED':
          return Step.PLANO;
        case 'PAID':
          return Step.CERTIFICADO;
        case 'CERTIFICATE_ADDED':
          return Step.AGENDAMENTO;
        default:
          return undefined;
      }
    } catch (error) {
      console.error('Error getting stage:', error);
      return undefined;
    }
  };

  return { validateStage, getStage };
}

export default useStageRegister;
