import { useQuery } from '@tanstack/react-query';
import filesApi from '../../../services/filesApi';
import { Tag } from '@/components/ui/Tag';
import useFilesFilters from './useFilesFilters';

export interface FileResponse {
  created_at: string;
  extension: string;
  id: string;
  name: string;
  pre_signed_url: string;
  size: number;
  status: string;
  tags: Tag[];
  updated_at: string;
  user_id: string;
}

export default function useGetFilesByUser() {
  const user_id = 'ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd';
  const { sortBy, tagIds } = useFilesFilters();
  return useQuery({
    queryKey: ['filesByUser', user_id, sortBy, tagIds],
    queryFn: async () => {
      const { data } = await filesApi.get(`/files/users/${user_id}`, {
        params: {
          sortBy,
          tagIds,
        },
      });

      return data?.data as FileResponse[];
    },

    staleTime: Infinity,
    enabled: !!user_id,
  });
}
