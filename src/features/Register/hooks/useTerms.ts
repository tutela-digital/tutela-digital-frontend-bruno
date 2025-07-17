import { useQuery } from '@tanstack/react-query';

import userApi from '@/services/userApi';

import { UseTerm } from '../types';

function useTerms() {
  return useQuery({
    queryKey: ['termos'],
    queryFn: async () => {
      const { data } = await userApi.get<UseTerm>('/use-terms/user-register');

      return data;
    },
  });
}

export default useTerms;
