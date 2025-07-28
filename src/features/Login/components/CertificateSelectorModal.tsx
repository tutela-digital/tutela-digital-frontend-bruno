import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Fieldset } from 'primereact/fieldset';
import { RadioButton } from 'primereact/radiobutton';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

import { useCertificateSelection } from '../hooks/useCertificateSelection';
import { useCertificateValidation } from '../hooks/useCertificateValidation';

const CertificateSelectorModal = NiceModal.create(() => {
  const { certificates } = useCertificates();
  const modal = useModal();
  const {
    selectedCertificate,
    formatExpirationDate,
    isCertificateValid,
    handleCertificateSelection,
  } = useCertificateSelection();

  const { sortedCertificates } = useValidCertificates(certificates);
  const { validCertificates } = useValidCertificates(certificates);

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
});

// eslint-disable-next-line react-refresh/only-export-components
export const showCertificateSelectorModal = () => {
  NiceModal.show(CertificateSelectorModal);
};

export default CertificateSelectorModal;
