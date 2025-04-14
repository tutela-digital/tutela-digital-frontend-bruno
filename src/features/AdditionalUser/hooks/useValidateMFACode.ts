import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';
import { showModalCertificate } from '../components/ModalCertificate';
import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

function useValidateMFACode(
  id: string,
  setError?: (error: string) => void,
  onSuccess?: () => void
) {
  const { certificates } = useCertificates();
  const { validCertificates } = useValidCertificates(certificates);
  return useMutation({
    mutationFn: async (code: string) => {
      const res = await userApi.get<{ token: string }>(
        `/users/${id}/secret-code-additional-user`,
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
      showModalCertificate({
        id,
        certificates: validCertificates,
        token: data.token!,
      });
      onSuccess?.();
    },
  });
}

export default useValidateMFACode;
