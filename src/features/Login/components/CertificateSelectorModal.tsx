import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import userApi from '@/services/userApi';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import { format, isBefore, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { showModalMFA } from './ModalMFA';
import { Fieldset } from 'primereact/fieldset';
import { RadioButton } from 'primereact/radiobutton';
import useUserStatus from '../hooks/useUserStatus';
import { useToast } from '@/shared/hooks/use-toast';
import useStageRegister from '../hooks/useStageRegister';
import { createInitializePayload } from '@/features/Home/hooks/useFileUpload';

export interface CertificateSelectorModalProps {
  certificates: Certificate[];
}

export interface Certificate {
  authorityKeyIdentifier: string;
  birthDate: string;
  certId: string;
  certificateData: string;
  certificateType: string;
  cnpj: string;
  cpf: string;
  email: string;
  expirationDate: string;
  icpBrasil: boolean;
  issueDate: string;
  issuer: string;
  keyLength: number;
  name: string;
  rg: string;
  serialNumber: string;
  subject: Subject[];
  subjectKeyIdentifier: string;
  trusted: boolean;
  validity: string;
}

export interface Subject {
  type: string;
}

interface ApiError {
  response?: {
    status: number;
    data: {
      message: string;
    };
  };
}

declare global {
  interface Window {
    BryWebExtension?: {
      isExtensionInstalled: () => Promise<boolean>;
      listCertificates: () => Promise<Certificate[]>;
      isNativeModuleInstalled: () => Promise<boolean>;
      promptUserToInstallNativeModule: () => Promise<boolean>;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      sign: (certificateId: string, payload: any) => Promise<any>;
    };
  }
}

const CertificateSelectorModal = NiceModal.create(
  ({ certificates }: CertificateSelectorModalProps) => {
    const modal = useModal();
    const { toast } = useToast();
    const [selectedCertificate, setSelectedCertificate] =
      useState<Certificate | null>(null);
    const { validateToken } = useUserStatus();
    const { validateStage } = useStageRegister();

    const sortedCertificates = useMemo(() => {
      const today = new Date();

      const isValidCertificate = (cert: Certificate) => {
        const expirationDate = parseISO(
          cert.expirationDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
        );
        return !isBefore(expirationDate, today) && cert.validity === 'VALID';
      };

      return [...certificates].sort((a, b) => {
        const isValidA = isValidCertificate(a);
        const isValidB = isValidCertificate(b);

        if (isValidA && !isValidB) return -1;
        if (!isValidA && isValidB) return 1;
        return 0;
      });
    }, [certificates]);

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
              // if (!response) {
              //   toast({
              //     title: 'Erro ao validar certificado com senha',
              //     description: 'Não foi possível validar o certificado',
              //     variant: 'destructive',
              //   });
              //   throw new Error('Certificado não autenticado.');
              // }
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
          const res = await userApi.get<{
            token: string;
          }>('/users/certificate-login', {
            headers: {
              'X-Client-Cert': encodeURIComponent(certificateData),
            },
          });
          return res.data;
        } catch (error) {
          const apiError = error as ApiError;
          console.error('Erro ao validar certificado:', apiError);
          modal.hide();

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
          throw error;
        }
      },
      onSuccess: async data => {
        const isValid = validateToken(data.token);
        const isCompletedRegister = validateStage(data.token);
        if (isValid && isCompletedRegister) {
          modal.hide();
          showModalMFA(data);
        } else {
          modal.hide();
        }
      },
    });

    const formatExpirationDate = (dateString: string) => {
      const [date] = dateString.split(' ');
      const [day, month, year] = date.split('/');
      const parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
      return format(parsedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
    };

    const isCertificateValid = (cert: Certificate) => {
      const today = new Date();
      const expirationDate = parseISO(
        cert.expirationDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
      );
      return !isBefore(expirationDate, today) && cert.validity === 'VALID';
    };

    const handleCertificateSelection = (cert: Certificate) => {
      if (isCertificateValid(cert)) {
        setSelectedCertificate(cert);
      }
    };

    const getButton = () => (
      <Button
        onClick={() => selectedCertificate && mutate(selectedCertificate)}
        disabled={!selectedCertificate || isPending}
        label={isPending ? 'Validando certificado...' : 'Confirmar certificado'}
        className="primary-button hover:opacity-95 disabled:opacity-50"
      />
    );

    return (
      <Dialog
        visible={modal.visible}
        header="Certificados"
        footer={getButton()}
        onHide={modal.hide}
      >
        <div className="sm:max-w-[600px] w-full">
          <Fieldset
            legend="Escolha um certificado válido da lista abaixo e clique em
              confirmar."
          >
            {sortedCertificates.map(cert => {
              const isValid = isCertificateValid(cert);
              return (
                <div
                  className={`flex items-center h-16 px-2 rounded transition-colors ${
                    selectedCertificate?.name === cert.name
                      ? 'bg-primary/10 border border-primary'
                      : isValid
                        ? 'hover:bg-gray-100'
                        : 'bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                  key={cert.name}
                  onClick={() => handleCertificateSelection(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleCertificateSelection(cert);
                    }
                  }}
                >
                  <div className="sr-only">
                    <RadioButton
                      inputId={cert.name}
                      name="certificate-selection"
                      value={cert.name}
                      disabled={!isValid}
                      checked={selectedCertificate?.name === cert.name}
                      onChange={() => handleCertificateSelection(cert)}
                    />
                  </div>
                  <label
                    htmlFor={cert.name}
                    className={`flex-1 cursor-pointer ${
                      selectedCertificate?.name === cert.name
                        ? 'font-medium text-primary'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">
                        {cert.name || '[CERTIFICADO SEM NOME]'}
                      </span>
                      <span className="text-sm text-gray-500">
                        Expira em: {formatExpirationDate(cert.expirationDate)}{' '}
                        {!isValid && ' - Certificado Inválido'}
                      </span>
                    </div>
                  </label>
                </div>
              );
            })}
          </Fieldset>
        </div>
      </Dialog>
    );
  }
);

// eslint-disable-next-line react-refresh/only-export-components
export const showCertificateSelectorModal = (
  props: CertificateSelectorModalProps
) => {
  NiceModal.show(CertificateSelectorModal, props);
};

export default CertificateSelectorModal;
