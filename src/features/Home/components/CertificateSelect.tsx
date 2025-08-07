import React, { memo } from 'react';

import { Dropdown } from 'primereact/dropdown';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';
import { Certificate } from '@/shared/types/certificate';

// Hook customizado para seleção de certificado digital
function useCertificateSelect(
  externalSelectedCertificate?: DigitalCertificate,
  onSelectCertificate?: (cert: DigitalCertificate) => void
) {
  const { certificates } = useCertificates();
  const { validCertificates } = useValidCertificates(certificates);
  const [selectedCertificate, setSelectedCertificate] = React.useState<
    DigitalCertificate | undefined
  >(externalSelectedCertificate);

  // Sincroniza seleção externa
  React.useEffect(() => {
    if (externalSelectedCertificate) {
      setSelectedCertificate(externalSelectedCertificate);
    }
  }, [externalSelectedCertificate]);

  const handleChange = React.useCallback(
    (event: { value: DigitalCertificate }) => {
      setSelectedCertificate(event.value);
      onSelectCertificate?.(event.value);
    },
    [onSelectCertificate]
  );

  return {
    validCertificates,
    selectedCertificate,
    handleChange,
  };
}

export const CertificateSelect = memo<{
  onSelectCertificate?: (certificado: DigitalCertificate) => void;
  selectedCertificate?: DigitalCertificate;
}>(({ onSelectCertificate, selectedCertificate }) => {
  const {
    validCertificates,
    selectedCertificate: value,
    handleChange,
  } = useCertificateSelect(selectedCertificate, onSelectCertificate);

  return (
    <div className="w-full space-y-2">
      <b className="mx-auto block text-center">
        1° Passo - Selecione um certificado para realizar a assinatura digital
        do seu arquivo
      </b>

      <Dropdown
        id="certificate-select"
        value={value}
        onChange={handleChange}
        options={validCertificates}
        optionLabel="label"
        placeholder="Escolha um certificado"
        className="w-full"
      />
    </div>
  );
});

export interface DigitalCertificate extends Certificate {
  label: string; // Rótulo do certificado
}
