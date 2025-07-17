import { useModal } from '@ebay/nice-modal-react';
import { useMutation,useQuery } from '@tanstack/react-query';
import { addHours,format } from 'date-fns';

import { showModalAppointment } from '@/features/Login/components/ModalAppointment';
import schedulingApi from '@/services/schedulingApi';
import { useToast } from '@/shared/hooks/use-toast';

import useAuth from './useAuth';
import useWizard, { Step } from './useWizard';

export function useScheduling() {
  const { toast } = useToast();
  const token = useAuth(state => state.token);
  const step = useWizard(state => state.step);
  const userId = useWizard(state => state.userId);
  const modal = useModal();

  const date = new Date();
  const startHour = format(addHours(date, 2), 'HH:mm');
  const startDate = format(date, 'yyyy-MM-dd');

  const { data, isLoading, isError } = useQuery({
    queryKey: ['agendamento'],
    queryFn: async () => {
      const res = await schedulingApi.get<
        {
          date_time_end: string;
          date_time_init: string;
          id: string;
          meeting_duration_minutes: number;
          status: string;
        }[]
      >('/availability', {
        params: {
          start_date: startDate,
          start_hour: startHour,
        },
        headers: {
          'user-id': userId,
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
    enabled: step === Step.AGENDAMENTO,
  });

  const { mutate: schedule, isPending: isByScheduling } = useMutation({
    mutationFn: async ({ id }: { id: string }) => {
      const selectedItem = data?.find(item => item.id === id);
      return schedulingApi.post(
        '/scheduler',
        {
          user_id: userId,
          available_dates_id: selectedItem,
        },
        {
          headers: {
            'user-id': userId,
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: () => {
      modal.hide();
      toast({
        title: 'Cadastro realizado com sucesso',
        description:
          'Você receberá um e-mail com mais detalhes sobre o agendamento no cartório',
        variant: 'success',
      });
      if (userId) showModalAppointment({ userId });
    },
    onError: () => {
      toast({
        title: 'Erro ao agendar',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });

  return {
    data,
    isLoading,
    isError,
    schedule,
    isByScheduling,
  };
}
