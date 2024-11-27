import { useMutation } from '@tanstack/react-query';
import filesApi from '../../../services/filesApi';
import { useToast } from '@/hooks/use-toast';
import { Endpoints } from '@/services/endpoints';

export default function useRequestDownload() {
  const { toast } = useToast();
  const user_id = 'ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd';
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
