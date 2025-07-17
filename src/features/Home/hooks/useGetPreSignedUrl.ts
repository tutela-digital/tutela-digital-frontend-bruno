import { useMutation } from '@tanstack/react-query';

import useBrowser from '@/features/Register/hooks/useBrowser';
import { Endpoints } from '@/services/endpoints';

import filesApi from '../../../services/filesApi';

interface FileProps {
  name: string;
  size: number;
  extension: string;
  user_id: string;
  tag_ids: string[];
  additional_information?: {
    ip: string | null;
    browser: string;
    so: string; // Representa o sistema operacional (os)
    latitude: string | null;
    longitude: string | null;
  };
}

interface PreSignedUrlResponse {
  created_at: string;
  extension: string;
  id: string;
  name: string;
  pre_signed_url: string;
  size: number;
  status: string;
  tags: {
    color: string;
    id: string;
    name: string;
    userId: string;
  }[];
  updated_at: string; // ISO date string
  user_id: string;
}

export default function useGetPreSignedUrl() {
  const { browserInfo } = useBrowser();

  return useMutation<PreSignedUrlResponse, Error, FileProps>({
    mutationFn: async ({
      name,
      size,
      extension,
      user_id,
      tag_ids,
      additional_information,
    }: FileProps) => {
      // Usar as informações do browser se não forem fornecidas explicitamente
      const browserData = additional_information || {
        ip: browserInfo?.ip || null,
        browser: browserInfo?.browser || '',
        so: browserInfo?.os || '', // Mapeia 'os' do browserInfo para 'so' na interface
        latitude: browserInfo?.latitude ? String(browserInfo.latitude) : null,
        longitude: browserInfo?.longitude
          ? String(browserInfo.longitude)
          : null,
      };

      const response = await filesApi.post<PreSignedUrlResponse>(
        Endpoints.FILES,
        {
          name,
          size,
          extension,
          user_id,
          tag_ids,
          additional_information: browserData,
        }
      );

      return response.data;
    },
  });
}
