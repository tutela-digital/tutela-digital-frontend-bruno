import { useMutation } from '@tanstack/react-query';

import { createInitializePayload } from '@/features/Home/hooks/useFileUpload';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';
import { Certificate } from '@/shared/types/certificate';

import { showModalMFA } from '../components/ModalMFA';

import useStageRegister from './useStageRegister';
import useUserStatus from './useUserStatus';

interface CertificateValidationResult {
  token: string;
}

interface UseCertificateValidationProps {
  onSuccess?: () => void;
  onError?: () => void;
  onHideModal?: () => void;
}

export function useCertificateValidation({
  onSuccess,
  onError,
  onHideModal,
}: UseCertificateValidationProps = {}) {
  const { toast } = useToast();
  const { validateToken } = useUserStatus();
  const { validateStage } = useStageRegister();

  const { mutate, isPending } = useMutation({
    mutationFn: async (certificate: Certificate) => {
      try {
        const payload = {
          hashAlgorithm: 'SHA256',
          signedAttributes: [
            {
              nonce: 38377,
              content:
                'MWkwGAYJKoZIhvcNAQkDMQsGCSqGSIb3DQEHATAcBgkqhkiG9w0BCQUxDxcNMjUwMzI4MjIxMzM4WjAvBgkqhkiG9w0BCQQxIgQguqJ8Fi1O2Zgv1PTuTC2wy6cRRsZWhOAVoagujrfiZ0s=',
            },
          ],
          nonce: 82279,
        };
        await window.BryWebExtension?.sign(
          certificate.certId,
          createInitializePayload(payload.signedAttributes[0].content)
        )
          .then(response => {
            console.log('OK:', response);
          })
          .catch(error => {
            console.log('Error:', error);
            toast({
              title: 'Erro ao validar certificado com senha',
              description: 'Não foi possível validar o certificado',
              variant: 'destructive',
            });
            throw error;
          });

        const { certificateData } = certificate;
        const res = await userApi.get<CertificateValidationResult>(
          '/users/certificate-login',
          {
            headers: {
              'X-Client-Cert': encodeURIComponent(certificateData),
            },
          }
        );
        return res.data;
      } catch (error) {
        const apiError = error as { response?: { status: number } };
        console.error('Erro ao validar certificado:', apiError);
        onHideModal?.();

        if (apiError.response?.status === 401) {
          toast({
            title: 'Usuário não encontrado.',
            description:
              'Este certificado está associado a nenhum usuário, cadastre-se.',
            variant: 'destructive',
          });
        } else {
          toast({
            title: 'Erro ao validar certificado',
            description: 'Não foi possível validar o certificado',
            variant: 'destructive',
          });
        }
        onError?.();
        throw error;
      }
    },
    onSuccess: async data => {
      const isValid = validateToken(data.token);
      let isCompletedRegister = false;

      // impede a sobreposição do modais
      if (isValid) {
        isCompletedRegister = validateStage(data.token);
      }

      if (isValid && isCompletedRegister) {
        onHideModal?.();
        showModalMFA(data);
        onSuccess?.();
      } else {
        onHideModal?.();
      }
    },
  });

  return {
    validateCertificate: mutate,
    isPending,
  };
}
