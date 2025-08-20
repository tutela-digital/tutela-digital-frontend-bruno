/* eslint-disable react-refresh/only-export-components */
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Fieldset } from 'primereact/fieldset';

import { Certificate } from '@/features/Register/types';

import { useCertificateSelection } from '../hooks/useCertificateSelection';

import { CertificateItem } from './CertificateItem';
import { showModalFinalized } from './ModalFinalized';

export interface SelectCertificateProps {
  id: string;
  certificates: Certificate[];
  token?: string;
}

const ModalCertificate = NiceModal.create(
  ({ id, certificates, token }: SelectCertificateProps) => {
    const modal = useModal();

    const {
      selectedCertificate,
      setSelectedCertificate,
      formatExpirationDate,
      isCertificateValid,
      sortCertificates,
      handleSelect,
      isPending,
    } = useCertificateSelection({
      id,
      token,
      onSuccess: () => {
        modal.hide();
        showModalFinalized();
      },
    });

    const sortedCertificates = sortCertificates(certificates);

    function handleSelectCertificate() {
      handleSelect();
    }

    const getButton = () => (
      <Button
        onClick={handleSelectCertificate}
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
        <div className="w-full sm:max-w-[600px]">
          <Fieldset legend="Escolha um certificado válido da lista abaixo e clique em confirmar.">
            {sortedCertificates.map(cert => (
              <CertificateItem
                key={cert.label}
                cert={cert}
                isSelected={selectedCertificate?.label === cert.label}
                isValid={isCertificateValid(cert)}
                onSelect={setSelectedCertificate}
                formatExpirationDate={formatExpirationDate}
              />
            ))}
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
