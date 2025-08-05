import { RadioButton } from 'primereact/radiobutton';

import { Certificate } from '@/features/Register/types';

function getContainerClasses(isSelected: boolean, isValid: boolean) {
  if (isSelected)
    return 'flex items-center h-16 px-2 rounded transition-colors bg-primary/10 border border-primary';
  if (isValid)
    return 'flex items-center h-16 px-2 rounded transition-colors hover:bg-gray-100';
  return 'flex items-center h-16 px-2 rounded transition-colors bg-gray-100 opacity-50 cursor-not-allowed';
}

function getLabelClasses(isSelected: boolean) {
  return `flex-1 cursor-pointer${isSelected ? ' font-medium text-primary' : ''}`;
}

interface CertificateRadioProps {
  cert: Certificate;
  isSelected: boolean;
  isValid: boolean;
  onSelect: () => void;
}

function CertificateRadio({
  cert,
  isSelected,
  isValid,
  onSelect,
}: CertificateRadioProps) {
  return (
    <div className="sr-only">
      <RadioButton
        inputId={cert.label}
        name="certificate-selection"
        value={cert.label}
        disabled={!isValid}
        checked={isSelected}
        onChange={onSelect}
      />
    </div>
  );
}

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
  const containerClasses = getContainerClasses(isSelected, isValid);
  const labelClasses = getLabelClasses(isSelected);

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
      aria-label={cert.label || '[CERTIFICADO SEM NOME]'}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInteraction();
        }
      }}
    >
      <CertificateRadio
        cert={cert}
        isSelected={isSelected}
        isValid={isValid}
        onSelect={handleInteraction}
      />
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
