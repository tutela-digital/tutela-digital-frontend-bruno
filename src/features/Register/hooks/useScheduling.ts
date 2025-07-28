import { useModal } from '@ebay/nice-modal-react';

import { showModalAppointment } from '@/features/Login/components/ModalAppointment';
import { useToast } from '@/shared/hooks/use-toast';

import useAuth from './useAuth';
import { useAvailableSlots } from './useAvailableSlots';
import { useScheduleAppointment } from './useScheduleAppointment';
import useWizard, { Step } from './useWizard';

export function useScheduling() {
  const { toast } = useToast();
  const token = useAuth(state => state.token);
  const step = useWizard(state => state.step);
  const userId = useWizard(state => state.userId);
  const modal = useModal();

  const {
    data: availableSlots,
    isLoading,
    isError,
  } = useAvailableSlots({
    userId: userId!,
    token: token!,
    enabled: step === Step.AGENDAMENTO,
  });

  const handleScheduleSuccess = () => {
    modal.hide();
    toast({
      title: 'Cadastro realizado com sucesso',
      description:
        'Você receberá um e-mail com mais detalhes sobre o agendamento no cartório',
      variant: 'success',
    });
    if (userId) {
      showModalAppointment({ userId });
    }
  };

  const handleScheduleError = () => {
    toast({
      title: 'Erro ao agendar',
      description: 'Tente novamente mais tarde',
      variant: 'destructive',
    });
  };

  const { mutate: scheduleAppointment, isPending: isByScheduling } =
    useScheduleAppointment({
      userId: userId!,
      token: token!,
      availableSlots,
      onSuccess: handleScheduleSuccess,
      onError: handleScheduleError,
    });

  const schedule = (params: { id: string } | string) => {
    const slotId = typeof params === 'string' ? params : params.id;
    scheduleAppointment({ slotId });
  };

  return {
    data: availableSlots,
    isLoading,
    isError,
    schedule,
    isByScheduling,
  };
}
