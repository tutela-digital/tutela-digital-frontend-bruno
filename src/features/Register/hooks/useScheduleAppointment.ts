import { useMutation } from '@tanstack/react-query';

import schedulingApi from '@/services/schedulingApi';

import { AvailableSlot, ScheduleAppointmentPayload } from '../types/scheduling';

interface UseScheduleAppointmentOptions {
  userId: string;
  token: string;
  availableSlots?: AvailableSlot[];
  onSuccess?: () => void;
  onError?: () => void;
}

export function useScheduleAppointment({
  userId,
  token,
  availableSlots,
  onSuccess,
  onError,
}: UseScheduleAppointmentOptions) {
  return useMutation({
    mutationFn: async ({ slotId }: { slotId: string }) => {
      const selectedSlot = availableSlots?.find(slot => slot.id === slotId);

      if (!selectedSlot) {
        throw new Error('Slot selecionado não encontrado');
      }

      const payload: ScheduleAppointmentPayload = {
        user_id: userId,
        available_dates_id: selectedSlot,
      };

      const response = await schedulingApi.post('/scheduler', payload, {
        headers: {
          'user-id': userId,
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    },
    onSuccess,
    onError,
  });
}
