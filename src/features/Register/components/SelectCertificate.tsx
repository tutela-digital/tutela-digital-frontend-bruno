/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Fieldset } from 'primereact/fieldset';

import { useLinkCertificate } from '../hooks/useLinkCertificate';
import { useSelectCertificate } from '../hooks/useSelectCertificate';
import { Certificate } from '../types';

import { CertificateItem } from './CertificateItem';

export interface SelectCertificateProps {
  id: string;
  certificates: Certificate[];
  onSuccess?: () => void;
  token?: string;
}

const SelectCertificate = NiceModal.create(
  ({ id, certificates, onSuccess, token }: SelectCertificateProps) => {
    const modal = useModal();
    const [selectedCertificate, setSelectedCertificate] =
      useState<Certificate | null>(null);
    const { sortCertificates } = useSelectCertificate();
    const { mutate, isPending } = useLinkCertificate({ id, token, onSuccess });

    const sortedCertificates = sortCertificates(certificates);

    const handleSelect = () => {
      if (selectedCertificate) {
        mutate(selectedCertificate);
      }
    };

    const footer = (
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
        footer={footer}
        onHide={modal.hide}
      >
        <div className="w-full sm:max-w-[600px]">
          <Fieldset legend="Escolha um certificado válido da lista abaixo e clique em confirmar.">
            {sortedCertificates.map(cert => (
              <CertificateItem
                key={cert.label}
                certificate={cert}
                isSelected={selectedCertificate?.label === cert.label}
                onSelect={setSelectedCertificate}
              />
            ))}
          </Fieldset>
        </div>
      </Dialog>
    );
  }
);

export const showModalSelecionarCertParaCadastro = (
  props: SelectCertificateProps
) => {
  NiceModal.show(SelectCertificate, props);
};

export default SelectCertificate;
