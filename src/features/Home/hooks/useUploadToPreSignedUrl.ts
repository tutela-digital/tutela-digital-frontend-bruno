import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

import useAuth from '@/features/Register/hooks/useAuth';

interface UploadToPreSignedUrlProps {
  file: File;
  preSignedUrl: string;
  fileId: string;
}

export default function useUploadToPreSignedUrl() {
  const user_id = useAuth(state => state.user_id);
  const token = useAuth(state => state.token);
  return useMutation<void, Error, UploadToPreSignedUrlProps>({
    mutationFn: async ({
      file,
      preSignedUrl,
      fileId,
    }: UploadToPreSignedUrlProps) => {
      const response = await axios.put(preSignedUrl, file, {
        headers: {
          'Content-Type': file.type,
          'x-amz-meta-fileid': fileId,
          'x-amz-meta-userid': user_id,
          'x-amz-meta-fileprocess': 'ENCRYPT_FILE',
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    },
  });
}
