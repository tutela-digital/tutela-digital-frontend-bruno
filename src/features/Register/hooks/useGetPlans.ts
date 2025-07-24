import { useSearchParams } from 'react-router-dom';

import { useQuery } from '@tanstack/react-query';

import paymentApi from '@/services/paymentApi';

import { PlanGroup } from '../types';

import useWizard from './useWizard';

function useGetPlans() {
  const userId = useWizard(state => state.userId);
  const [searchParams] = useSearchParams();
  const testParam = searchParams.get('testenossodecadadia');
  const param =
    testParam === 'abcdopele' ? `?testenossodecadadia=${testParam}` : '';

  return useQuery({
    queryKey: ['planos', userId],
    queryFn: async () => {
      const { data } = await paymentApi.get<PlanGroup[]>(`/plans${param}`, {
        headers: {
          Authorization: 'jwt-from-the-temporary-login',
          'user-id': userId,
        },
      });

      return data;
    },
  });
}

export default useGetPlans;
