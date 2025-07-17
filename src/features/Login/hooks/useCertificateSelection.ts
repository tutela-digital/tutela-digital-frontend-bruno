import { useState } from 'react';

import { format, isBefore, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { Certificate } from '@/shared/types/certificate';

export function useCertificateSelection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const formatExpirationDate = (dateString: string) => {
    const [date] = dateString.split(' ');
    const [day, month, year] = date.split('/');
    const parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
    return format(parsedDate, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  };

  const isCertificateValid = (cert: Certificate) => {
    const today = new Date();
    const expirationDate = parseISO(
      cert.expirationDate.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1')
    );
    return !isBefore(expirationDate, today) && cert.validity === 'VALID';
  };

  const handleCertificateSelection = (cert: Certificate) => {
    if (isCertificateValid(cert)) {
      setSelectedCertificate(cert);
    }
  };

  return {
    selectedCertificate,
    setSelectedCertificate,
    formatExpirationDate,
    isCertificateValid,
    handleCertificateSelection,
  };
}
