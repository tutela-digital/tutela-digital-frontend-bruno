/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Fieldset } from 'primereact/fieldset';
import { RadioButton } from 'primereact/radiobutton';

import { useSelectCertificate } from '@/features/Register/hooks/useSelectCertificate';
import { Certificate } from '@/features/Register/types';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

import { showModalFinalized } from './ModalFinalized';

export interface SelectCertificateProps {
  id: string;
  certificates: Certificate[];
  token?: string;
}

const ModalCertificate = NiceModal.create(
  ({ id, certificates, token }: SelectCertificateProps) => {
    const modal = useModal();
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
      onSuccess: async () => {
        modal.hide();
        showModalFinalized();
      },
      onError: () => {
        toast({
          title: 'Erro ao carregar certificado',
          description: 'Tente novamente mais tarde',
          variant: 'destructive',
        });
      },
    });

    const sortedCertificates = sortCertificates(certificates);

    function handleSelect() {
      mutate(selectedCertificate!);
    }

    const getButton = () => (
      <Button
        onClick={handleSelect}
        disabled={!selectedCertificate || isPending}
        label={isPending ? 'Validando certificado...' : 'Confirmar certificado'}
        className="primary-button hover:opacity-95 disabled:opacity-50"
      />
    );

    return (
      <Dialog
        visible={modal.visible}
        header="Selecione um Certificado"
        footer={getButton()}
        onHide={modal.hide}
      >
        <div className="sm:max-w-[600px] w-full">
          <Fieldset legend="Escolha um certificado válido da lista abaixo e clique em confirmar.">
            {sortedCertificates.map(cert => {
              const isValid = isCertificateValid(cert);
              return (
                <div
                  className={`flex items-center h-16 px-2 rounded transition-colors ${
                    selectedCertificate?.label === cert.label
                      ? 'bg-primary/10 border border-primary'
                      : isValid
                        ? 'hover:bg-gray-100'
                        : 'bg-gray-100 opacity-50 cursor-not-allowed'
                  }`}
                  key={cert.label}
                  onClick={() => isValid && setSelectedCertificate(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      if (isValid) {
                        setSelectedCertificate(cert);
                      }
                    }
                  }}
                >
                  <div className="sr-only">
                    <RadioButton
                      inputId={cert.label}
                      name="certificate-selection"
                      value={cert.label}
                      disabled={!isValid}
                      checked={selectedCertificate?.label === cert.label}
                      onChange={() => isValid && setSelectedCertificate(cert)}
                    />
                  </div>
                  <label
                    htmlFor={cert.label}
                    className={`flex-1 cursor-pointer ${
                      selectedCertificate?.label === cert.label
                        ? 'font-medium text-primary'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">
                        {cert.label || '[CERTIFICADO SEM NOME]'}
                      </span>
                      <span className="text-sm text-gray-500">
                        Expira em: {formatExpirationDate(cert.expirationDate)}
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

export const showModalCertificate = (props: SelectCertificateProps) => {
  NiceModal.show(ModalCertificate, props);
};

export default ModalCertificate;
