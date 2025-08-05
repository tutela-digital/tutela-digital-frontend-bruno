import { RadioButton } from 'primereact/radiobutton';

import { Certificate } from '@/features/Register/types';

interface CertificateItemProps {
  cert: Certificate;
  isSelected: boolean;
  isValid: boolean;
  onSelect: (cert: Certificate) => void;
  formatExpirationDate: (date: string) => string;
}

export function CertificateItem({
  cert,
  isSelected,
  isValid,
  onSelect,
  formatExpirationDate,
}: CertificateItemProps) {
  const containerClasses = `flex items-center h-16 px-2 rounded transition-colors ${
    isSelected
      ? 'bg-primary/10 border border-primary'
      : isValid
        ? 'hover:bg-gray-100'
        : 'bg-gray-100 opacity-50 cursor-not-allowed'
  }`;

  const labelClasses = `flex-1 cursor-pointer ${
    isSelected ? 'font-medium text-primary' : ''
  }`;

  function handleInteraction() {
    if (isValid) {
      onSelect(cert);
    }
  }

  return (
    <div
      className={containerClasses}
      key={cert.label}
      onClick={handleInteraction}
      role="button"
      tabIndex={0}
      onKeyPress={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleInteraction();
        }
      }}
    >
      <div className="sr-only">
        <RadioButton
          inputId={cert.label}
          name="certificate-selection"
          value={cert.label}
          disabled={!isValid}
          checked={isSelected}
          onChange={handleInteraction}
        />
      </div>
      <label htmlFor={cert.label} className={labelClasses}>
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
}
