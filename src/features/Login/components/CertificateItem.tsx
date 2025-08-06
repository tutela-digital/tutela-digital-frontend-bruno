import { RadioButton } from 'primereact/radiobutton';

import { cn } from '@/shared/lib/utils';
import { Certificate } from '@/shared/types/certificate';

type CertificateItemProps = {
  certificate: Certificate;
  isSelected: boolean;
  isValid: boolean;
  onSelect: (certificate: Certificate) => void;
  formatExpirationDate: (date: string) => string;
};

export function CertificateItem({
  certificate,
  isSelected,
  isValid,
  onSelect,
  formatExpirationDate,
}: CertificateItemProps) {
  const { name, expirationDate } = certificate;

  const containerClasses = cn(
    'flex h-16 items-center rounded px-2 transition-colors',
    {
      'bg-primary/10 border-primary border': isSelected,
      'hover:bg-gray-100': isValid && !isSelected,
      'cursor-not-allowed bg-gray-100 opacity-50': !isValid,
    }
  );

  const labelClasses = cn('flex-1 cursor-pointer', {
    'text-primary font-medium': isSelected,
  });

  const handleSelect = () => {
    if (isValid) {
      onSelect(certificate);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleSelect();
    }
  };

  return (
    <div
      className={containerClasses}
      onClick={handleSelect}
      onKeyPress={handleKeyPress}
      role="button"
      tabIndex={isValid ? 0 : -1}
      aria-disabled={!isValid}
    >
      <div className="sr-only">
        <RadioButton
          inputId={name}
          name="certificate-selection"
          value={name}
          disabled={!isValid}
          checked={isSelected}
          onChange={handleSelect}
        />
      </div>
      <label htmlFor={name} className={labelClasses}>
        <div className="flex flex-col">
          <span className="font-semibold">
            {name || '[CERTIFICADO SEM NOME]'}
          </span>
          <span className="text-sm text-gray-500">
            Expira em: {formatExpirationDate(expirationDate)}{' '}
            {!isValid && ' - Certificado Inválido'}
          </span>
        </div>
      </label>
    </div>
  );
}
