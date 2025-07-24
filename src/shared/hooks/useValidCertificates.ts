import { useMemo } from 'react';

import { isBefore, parseISO } from 'date-fns';

import { Certificate } from '../types/certificate';

/**
 * Converte uma data no formato DD/MM/YYYY para o formato ISO (YYYY-MM-DD)
 * @param dateString Data no formato DD/MM/YYYY
 * @returns Data no formato ISO (YYYY-MM-DD)
 */
const convertToISODate = (dateString: string): Date => {
  return parseISO(dateString.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1'));
};

/**
 * Verifica se um certificado é válido com base na data de expiração e status
 * @param cert Certificado a ser verificado
 * @param currentDate Data atual para comparação
 * @returns true se o certificado for válido, false caso contrário
 */
const isValidCertificate = (
  cert: Certificate,
  currentDate: Date = new Date()
): boolean => {
  const expirationDate = convertToISODate(cert.expirationDate);
  return !isBefore(expirationDate, currentDate) && cert.validity === 'VALID';
};

/**
 * Hook que filtra e ordena certificados válidos
 * @param certificates Lista de certificados a serem filtrados
 * @returns Objeto contendo a lista de certificados ordenados e a lista de certificados válidos
 */
export const useValidCertificates = (certificates: Certificate[]) => {
  // Ordena os certificados colocando os válidos primeiro
  const sortedCertificates = useMemo(() => {
    const today = new Date();

    return [...certificates].sort((a, b) => {
      const isValidA = isValidCertificate(a, today);
      const isValidB = isValidCertificate(b, today);

      if (isValidA && !isValidB) return -1;
      if (!isValidA && isValidB) return 1;
      return 0;
    });
  }, [certificates]);

  // Filtra apenas os certificados válidos e adiciona a propriedade label
  const validCertificates = useMemo(() => {
    const today = new Date();
    return sortedCertificates
      .filter(cert => isValidCertificate(cert, today))
      .map(cert => ({
        ...cert,
        label: cert.name, // Usa o nome do certificado como label
      }));
  }, [sortedCertificates]);

  return {
    sortedCertificates,
    validCertificates,
  };
};
