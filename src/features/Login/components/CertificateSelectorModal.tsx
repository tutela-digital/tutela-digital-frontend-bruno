import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Fieldset } from 'primereact/fieldset';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

import { useCertificateSelection } from '../hooks/useCertificateSelection';
import { useCertificateValidation } from '../hooks/useCertificateValidation';

import { CertificateItem } from './CertificateItem';

const CertificateSelectorModal = NiceModal.create(() => {
  const { certificates } = useCertificates();
  const modal = useModal();
  const {
    selectedCertificate,
    formatExpirationDate,
    isCertificateValid,
    handleCertificateSelection,
  } = useCertificateSelection();

  const { sortedCertificates, validCertificates } =
    useValidCertificates(certificates);

  const { validateCertificate, isPending } = useCertificateValidation({
    onHideModal: modal.hide,
  });

  const getButton = () => (
    <Button
      onClick={() =>
        selectedCertificate && validateCertificate(selectedCertificate)
      }
      disabled={!selectedCertificate || isPending}
      label={isPending ? 'Validando certificado...' : 'Confirmar certificado'}
      className="primary-button hover:opacity-95 disabled:opacity-50"
    />
  );
  const getAddCertificateButton = () => (
    <Button
      onClick={() => console.log('add certificate')}
      label="Adicionar certificado válido"
      className="primary-button hover:opacity-95 disabled:opacity-50"
    />
  );

  return (
    <Dialog
      visible={modal.visible}
      header="Certificados"
      footer={
        validCertificates.length >= 1 ? getButton() : getAddCertificateButton()
      }
      onHide={modal.hide}
    >
      <div className="w-full sm:max-w-[600px]">
        <Fieldset
          legend="Escolha um certificado válido da lista abaixo e clique em
              confirmar."
        >
          {sortedCertificates.map(cert => (
            <CertificateItem
              key={cert.name}
              certificate={cert}
              isSelected={selectedCertificate?.name === cert.name}
              isValid={isCertificateValid(cert)}
              onSelect={handleCertificateSelection}
              formatExpirationDate={formatExpirationDate}
            />
          ))}
        </Fieldset>
      </div>
    </Dialog>
  );
});

// eslint-disable-next-line react-refresh/only-export-components
export const showCertificateSelectorModal = () => {
  NiceModal.show(CertificateSelectorModal);
};

export default CertificateSelectorModal;
