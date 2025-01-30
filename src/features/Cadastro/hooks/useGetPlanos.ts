import paymentApi from '@/services/paymentApi';
import { useQuery } from '@tanstack/react-query';
import useWizard from './useWizard';
import { Plan } from '../types';

function useGetPlanos() {
  const userId = useWizard(state => state.userId);

  return useQuery({
    queryKey: ['planos', userId],
    queryFn: async () => {
      const { data } = await paymentApi.get<Plan[]>('/plans', {
        headers: {
          Authorization: 'jwt-from-the-temporary-login',
          'user-id': userId,
        },
      });

      return data;
    },
  });
}

export default useGetPlanos;
