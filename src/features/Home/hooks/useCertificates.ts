/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useMemo, useState } from 'react';

export const useCertificates = () => {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [extensionInstalled, setExtensionInstalled] = useState(false);

  const checkExtensionInstalled = useCallback(async () => {
    try {
      //Verifica se a extensão está instalada
      const isInstalled = await (
        window as any
      ).BryWebExtension?.isExtensionInstalled();
      //Seta true se ambas as verificações forem verdadeiras
      setExtensionInstalled(isInstalled);
    } catch (error) {
      console.error('Erro ao verificar instalação da extensão:', error);
      setExtensionInstalled(false);
    }
  }, []);

  const fetchCertificates = useCallback(async () => {
    //Verifica se o estado derivado das verificações anteriores é verdadeiro
    if (extensionInstalled) {
      try {
        const certs = await (window as any).BryWebExtension?.listCertificates();
        const formattedCertificates = certs.map((cert: any) => ({
          ...cert,
          label: cert.name,
        }));
        setCertificates(formattedCertificates);
      } catch (error) {
        console.error('Erro ao listar certificados:', error);
        setCertificates([]);
      }
    }
  }, [extensionInstalled]);

  useEffect(() => {
    checkExtensionInstalled();
    fetchCertificates();
  }, [checkExtensionInstalled, fetchCertificates]);

  return useMemo(
    () => ({
      certificates,
      extensionInstalled,
    }),
    [certificates, extensionInstalled]
  );
};
