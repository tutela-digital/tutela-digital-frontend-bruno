import { useQuery } from '@tanstack/react-query';

import schedulingApi from '@/services/schedulingApi';

import { AvailableSlot } from '../types/scheduling';
import { generateAvailabilityParams } from '../utils/schedulingUtils';

interface UseAvailableSlotsOptions {
  userId: string;
  token: string;
  enabled?: boolean;
}

export function useAvailableSlots({
  userId,
  token,
  enabled = true,
}: UseAvailableSlotsOptions) {
  const params = generateAvailabilityParams();

  return useQuery({
    queryKey: ['available-slots', params.start_date, params.start_hour],
    queryFn: async (): Promise<AvailableSlot[]> => {
      const response = await schedulingApi.get<AvailableSlot[]>(
        '/availability',
        {
          params,
          headers: {
            'user-id': userId,
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    },
    enabled: enabled && !!userId && !!token,
  });
}
