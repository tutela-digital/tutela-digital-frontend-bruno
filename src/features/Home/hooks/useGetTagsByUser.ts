import { useQuery } from '@tanstack/react-query';

import useAuth from '@/features/Register/hooks/useAuth';
import { Endpoints } from '@/services/endpoints';

import filesApi from '../../../services/filesApi';

export default function useGetTagsByUser() {
  const user_id = useAuth(state => state.user_id) as string;

  return useQuery({
    queryKey: ['tagsByUser', user_id],
    queryFn: async () => {
      const { data } = await filesApi.get(
        Endpoints.LISTAR_TAGS.replace('{userId}', user_id)
      );

      return data;
    },

    staleTime: Infinity,
    enabled: !!user_id,
  });
}
