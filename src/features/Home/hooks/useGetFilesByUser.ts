import { useQuery } from '@tanstack/react-query';

import { Tag } from '@/features/Home/components/Tag';
import useAuth from '@/features/Register/hooks/useAuth';

import filesApi from '../../../services/filesApi';
import { FileStatus } from '../types';

import useFilesFilters from './useFilesFilters';

export interface FileResponse {
  created_at: string;
  extension: string;
  id: string;
  name: string;
  pre_signed_url: string;
  size: number;
  status: FileStatus;
  tags: Tag[];
  updated_at: string;
  user_id: string;
}
export default function useGetFilesByUser() {
  const user_id = useAuth(state => state.user_id);
  const { sortBy, tagIds, pageNumber } = useFilesFilters();

  return useQuery({
    queryKey: ['filesByUser', user_id, sortBy, tagIds, pageNumber],
    refetchInterval: 30000, // Refetch a cada 30 segundos
    queryFn: async () => {
      const params = {
        sortBy,
        page: pageNumber - 1,
        size: 8,
      };

      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        searchParams.append(key, value as string);
      });

      // Adicionando cada tagId separadamente
      tagIds.forEach(id => {
        searchParams.append('tagIds', id);
      });

      const { data } = await filesApi.get(
        `/files/users/${user_id}?${searchParams.toString()}`
      );

      // Garantir que os dados estão corretamente tipados
      const files = data.data.map((file: FileResponse) => ({
        ...file,
        status: file.status as FileStatus,
      }));

      return { files, ...data };
    },
    staleTime: Infinity,
    enabled: !!user_id,
  });
}
