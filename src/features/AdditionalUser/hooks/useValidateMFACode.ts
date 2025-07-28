import { useMutation } from '@tanstack/react-query';

import userApi from '@/services/userApi';
import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

import { showModalCertificate } from '../components/ModalCertificate';

function useValidateMFACode(
  userId: string,
  setError?: (error: string) => void,
  onSuccess?: (token: string) => void
) {
  const { certificates } = useCertificates();
  const { validCertificates } = useValidCertificates(certificates);
  return useMutation({
    mutationFn: async (code: string) => {
      const res = await userApi.get<{ token: string }>(
        `/users/${userId}/secret-code-additional-user`,
        {
          params: {
            code,
          },
        }
      );

      return res.data;
    },
    onError: () => {
      setError?.('Código de confirmação inválido');
    },
    onSuccess(data) {
      onSuccess?.(data.token!);
      showModalCertificate({
        id: userId,
        certificates: validCertificates,
        token: data.token!,
      });
    },
  });
}

export default useValidateMFACode;
