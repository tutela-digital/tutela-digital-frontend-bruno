import { memo, useCallback, useEffect,useState } from 'react';

import { Dropdown } from 'primereact/dropdown';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';
import { Certificate } from '@/shared/types/certificate';

export const CertificateSelect = memo<{
  onSelectCertificate?: (certificado: DigitalCertificate) => void;
  selectedCertificate?: DigitalCertificate;
}>(
  ({
    onSelectCertificate,
    selectedCertificate: externalSelectedCertificate,
  }) => {
    const { certificates } = useCertificates();
    const { validCertificates } = useValidCertificates(certificates);
    console.log(validCertificates);
    const [internalSelectedCertificate, setInternalSelectedCertificate] =
      useState<DigitalCertificate | undefined>(externalSelectedCertificate);

    // Sincroniza o certificado selecionado externamente com o estado interno
    useEffect(() => {
      if (externalSelectedCertificate) {
        setInternalSelectedCertificate(externalSelectedCertificate);
      }
    }, [externalSelectedCertificate]);

    const handleCertificateChange = useCallback(
      (event: { value: DigitalCertificate }) => {
        setInternalSelectedCertificate(event.value);
        onSelectCertificate?.(event.value);
      },
      [onSelectCertificate]
    );

    return (
      <div className="w-full space-y-2">
        <b className="block text-center mx-auto">
          1° Passo - Selecione um certificado para realizar a assinatura digital
          do seu arquivo
        </b>

        <Dropdown
          id="certificate-select"
          value={externalSelectedCertificate || internalSelectedCertificate}
          onChange={handleCertificateChange}
          options={validCertificates}
          optionLabel="label"
          placeholder="Escolha um certificado"
          className="w-full"
        />
      </div>
    );
  }
);

export interface DigitalCertificate extends Certificate {
  label: string; // Rótulo do certificado
}
