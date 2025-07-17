import { useQuery } from '@tanstack/react-query';

import schedulingApi from '@/services/schedulingApi';

interface Appointment {
  userId: string;
}
export interface AppointmentResponse {
  id: string;
  user_id: string;
  available_dates: AvailableDates;
  created_at: string;
  canceled_at: string;
  status: string;
}

export interface AvailableDates {
  id: string;
  date_time_init: string;
  date_time_end: string;
  meeting_duration_minutes: number;
  status: string;
}

export function useAppointments() {
  const useGetAppointmentsById = ({ userId }: Appointment) => {
    return useQuery({
      queryKey: ['appointment', userId],
      queryFn: async () => {
        const res = await schedulingApi.get<AppointmentResponse>(
          `/scheduler/${userId}`,
          {}
        );
        return res.data;
      },
      enabled: !!userId, // Only run the query if userId exists
    });
  };

  return {
    getAppointmentsById: useGetAppointmentsById,
  };
}
