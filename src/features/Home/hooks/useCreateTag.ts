import { useMutation, useQueryClient } from '@tanstack/react-query';
import filesApi from '../../../services/filesApi';
import { useToast } from '@/shared/hooks/use-toast';
import { Endpoints } from '@/services/endpoints';
import useAuth from '@/features/Register/hooks/useAuth';
import { Tag } from '@/features/Home/components/Tag';

interface CreateTagParams {
  name: string;
  color: string;
  user_id: string;
}

export default function useCreateTag(afterCreate: (data: Tag) => void) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const user_id = useAuth(state => state.user_id);
  return useMutation({
    mutationFn: async (tag: CreateTagParams) => {
      const { data } = await filesApi.post(Endpoints.TAGS, {
        name: tag.name,
        color: tag.color,
        user_id,
      });
      return data;
    },
    onSuccess: data => {
      queryClient.invalidateQueries({ queryKey: ['tagsByUser', user_id] });
      toast({
        title: 'Categoria criada com sucesso',
        variant: 'success',
      });
      afterCreate(data);
    },
  });
}
