import { useState } from 'react';

import { useMutation } from '@tanstack/react-query';

import { useSelectCertificate } from '@/features/Register/hooks/useSelectCertificate';
import { Certificate } from '@/features/Register/types';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

interface UseCertificateSelectionProps {
  id: string;
  token?: string;
  onSuccess: () => void;
}

export function useCertificateSelection({
  id,
  token,
  onSuccess,
}: UseCertificateSelectionProps) {
  const { toast } = useToast();
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const { formatExpirationDate, isCertificateValid, sortCertificates } =
    useSelectCertificate();

  const { mutate, isPending } = useMutation({
    mutationFn: async (certificate: Certificate) => {
      const { certificateData } = certificate;
      const res = await userApi.post<{
        token: string;
      }>(`/users/${id}/operational-certificates`, null, {
        headers: {
          'X-Client-Cert': encodeURIComponent(certificateData),
          Authorization: `Bearer ${token}`,
          'Content-Type': '*/*',
        },
      });

      return res.data;
    },
    onSuccess: () => {
      onSuccess();
    },
    onError: () => {
      toast({
        title: 'Erro ao carregar certificado',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });

  function handleSelect() {
    if (selectedCertificate) {
      mutate(selectedCertificate);
    }
  }

  return {
    selectedCertificate,
    setSelectedCertificate,
    formatExpirationDate,
    isCertificateValid,
    sortCertificates,
    handleSelect,
    isPending,
  };
}
