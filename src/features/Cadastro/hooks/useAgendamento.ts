import { useQuery, useMutation } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useModal } from '@ebay/nice-modal-react';
import schedulingApi from '@/services/schedulingApi';
import useWizard, { Step } from './useWizard';
import useAuth from './useAuth';
import { format } from 'date-fns';

export function useAgendamento() {
  const { toast } = useToast();
  const token = useAuth(state => state.token);
  const step = useWizard(state => state.step);
  const userId = useWizard(state => state.userId);
  const modal = useModal();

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
          start_date: format(new Date(), 'dd/MM/yyyy'),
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

  const { mutate: agendar, isPending: isAgendando } = useMutation({
    mutationFn: async ({
      id,
      accept_use_terms,
    }: {
      id: string;
      accept_use_terms: any;
    }) => {
      const selectedItem = data?.find(item => item.id === id);
      return schedulingApi.post(
        '/scheduler',
        {
          user_id: userId,
          available_dates_id: selectedItem,
          accept_use_terms,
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
    agendar,
    isAgendando,
  };
}
