import { jwtDecode } from 'jwt-decode';

import useWizard, { Step } from '@/features/Register/hooks/useWizard';

import { showModalAppointment } from '../components/ModalAppointment';
import { showModalUserStatus } from '../components/ModalUserStatus';
import { showTemporaryLoginModal } from '../components/TemporaryLoginModal';

import { DecodedToken } from './useUserStatus';

// Função pura para validar estágio
export function getStageRegisterStatus(token: string): DecodedToken | null {
  try {
    return jwtDecode<DecodedToken>(token);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}

export function getStageStep(decodedToken: DecodedToken): Step | undefined {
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
}

function useStageRegister() {
  const { setUserId } = useWizard();

  const validateStage = (token: string): boolean => {
    const decodedToken = getStageRegisterStatus(token);
    if (!decodedToken) return false;
    switch (decodedToken.stage_register) {
      case 'COMPLETED':
        return true;
      case 'SCHEDULED':
        showModalAppointment({ userId: decodedToken.user_id });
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
  };

  const getStage = (token: string): Step | undefined => {
    const decodedToken = getStageRegisterStatus(token);
    if (!decodedToken) return undefined;
    setUserId(decodedToken.user_id);
    return getStageStep(decodedToken);
  };

  return { validateStage, getStage };
}

export default useStageRegister;
