import { useEffect, useMemo, useState } from 'react';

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

  const { data, isLoading, isError } = useAvailableSlots({
    userId: userId!,
    token: token!,
    enabled: step === Step.AGENDAMENTO,
  });

  const [selectedDate, setSelectedDate] = useState<Date>();

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao carregar datas de agendamento',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError, toast]);

  useEffect(() => {
    if (data && data.length > 0) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const hasAvailableToday = data.some(item => {
        const itemDate = new Date(item.date_time_init);
        return (
          item.status === 'AVAILABLE' &&
          itemDate.toDateString() === today.toDateString()
        );
      });

      if (hasAvailableToday) {
        setSelectedDate(today);
      } else {
        const firstAvailableDate = data
          .filter(
            item =>
              item.status === 'AVAILABLE' &&
              new Date(item.date_time_init) > today,
          )
          .sort(
            (a, b) =>
              new Date(a.date_time_init).getTime() -
              new Date(b.date_time_init).getTime(),
          )[0];

        if (firstAvailableDate) {
          setSelectedDate(new Date(firstAvailableDate.date_time_init));
        }
      }
    }
  }, [data]);

  const availableDates = useMemo(
    () =>
      data
        ?.filter(item => item.status === 'AVAILABLE')
        .map(item => new Date(item.date_time_init)),
    [data],
  );

  const filteredTimes = useMemo(
    () =>
      data
        ?.filter(item => {
          const initDate = new Date(item.date_time_init);
          return (
            item.status === 'AVAILABLE' &&
            selectedDate &&
            initDate.toDateString() === selectedDate.toDateString()
          );
        })
        .map(item => ({
          label: new Date(item.date_time_init).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'UTC',
          }),
          value: item.id,
        }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    [selectedDate, data],
  );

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
      availableSlots: data,
      onSuccess: handleScheduleSuccess,
      onError: handleScheduleError,
    });

  const schedule = (params: { id: string } | string) => {
    const slotId = typeof params === 'string' ? params : params.id;
    scheduleAppointment({ slotId });
  };

  return {
    isLoading,
    isByScheduling,
    schedule,
    selectedDate,
    availableDates,
    filteredTimes,
    handleDateSelect: setSelectedDate,
  };
}
