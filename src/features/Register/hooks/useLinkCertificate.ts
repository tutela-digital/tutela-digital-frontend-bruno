import { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';

import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

import { Certificate } from '../types';

interface UseLinkCertificateProps {
  id: string;
  token?: string;
  onSuccess?: () => void;
}

export function useLinkCertificate({ id, token, onSuccess }: UseLinkCertificateProps) {
  const modal = useModal();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (certificate: Certificate) => {
      const { certificateData } = certificate;
      const res = await userApi.post<{
        token: string;
      }>(`/users/${id}/certificates`, null, {
        headers: {
          'X-Client-Cert': encodeURIComponent(certificateData),
          Authorization: `Bearer ${token}`,
          'Content-Type': '*/*',
        },
      });
      return res.data;
    },
    onSuccess: () => {
      modal.hide();
      onSuccess?.();
    },
    onError: () => {
      toast({
        title: 'Erro ao vincular certificado',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });
}
