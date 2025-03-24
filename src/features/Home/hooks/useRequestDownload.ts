import { useMutation } from '@tanstack/react-query';
import filesApi from '../../../services/filesApi';
import { useToast } from '@/shared/hooks/use-toast';
import { Endpoints } from '@/services/endpoints';
import useAuth from '@/features/Register/hooks/useAuth';

export default function useRequestDownload() {
  const { toast } = useToast();
  const user_id = useAuth(state => state.user_id) as string;
  return useMutation({
    mutationFn: async (fileId: string) => {
      const { data } = await filesApi.post(
        Endpoints.SOLICITAR_DOWNLOAD.replace('{userId}', user_id).replace(
          '{fileId}',
          fileId
        )
      );
      return data;
    },
    onSuccess: () => {
      toast({
        title: 'Download solicitado com sucesso',
        description: 'Você receberá um email com o link para o download',
        variant: 'success',
      });
    },
  });
}
