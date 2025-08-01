import { RadioButton } from 'primereact/radiobutton';

import { useSelectCertificate } from '../hooks/useSelectCertificate';
import { Certificate } from '../types';

interface CertificateItemProps {
  certificate: Certificate;
  isSelected: boolean;
  onSelect: (certificate: Certificate) => void;
}

export function CertificateItem({ certificate, isSelected, onSelect }: CertificateItemProps) {
  const { formatExpirationDate, isCertificateValid } = useSelectCertificate();
  const isValid = isCertificateValid(certificate);

  const handleSelect = () => {
    if (isValid) {
      onSelect(certificate);
    }
  };

  return (
    <div
      className={`flex items-center h-16 px-2 rounded transition-colors ${
        isSelected
          ? 'bg-primary/10 border border-primary'
          : isValid
            ? 'hover:bg-gray-100'
            : 'bg-gray-100 opacity-50 cursor-not-allowed'
      }`}
      onClick={handleSelect}
      role="button"
      tabIndex={0}
      onKeyPress={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleSelect();
        }
      }}
    >
      <div className="sr-only">
        <RadioButton
          inputId={certificate.label}
          name="certificate-selection"
          value={certificate.label}
          disabled={!isValid}
          checked={isSelected}
          onChange={handleSelect}
        />
      </div>
      <label
        htmlFor={certificate.label}
        className={`flex-1 cursor-pointer ${
          isSelected ? 'font-medium text-primary' : ''
        }`}
      >
        <div className="flex flex-col">
          <span className="font-semibold">
            {certificate.label || '[CERTIFICADO SEM NOME]'}
          </span>
          <span className="text-sm text-gray-500">
            Expira em: {formatExpirationDate(certificate.expirationDate)}
            {!isValid && ' - Certificado Inválido'}
          </span>
        </div>
      </label>
    </div>
  );
}
