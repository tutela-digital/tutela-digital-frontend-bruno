import { format, isBefore, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Certificate } from '../types';

export function useSelecionarCertificado() {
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

  const sortCertificates = (certificates: Certificate[]) => {
    return [...certificates].sort((a, b) => {
      const isValidA = isCertificateValid(a);
      const isValidB = isCertificateValid(b);

      if (isValidA && !isValidB) return -1;
      if (!isValidA && isValidB) return 1;
      return 0;
    });
  };

  return {
    formatExpirationDate,
    isCertificateValid,
    sortCertificates,
  };
}
