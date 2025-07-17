import { useCallback, useEffect, useMemo, useState } from 'react';

import { Certificate } from '../types/certificate';

declare global {
  interface Window {
    BryWebExtension?: {
      isExtensionInstalled: () => Promise<boolean>;
      listCertificates: () => Promise<Certificate[]>;
      isNativeModuleInstalled: () => Promise<boolean>;
      promptUserToInstallNativeModule: () => Promise<boolean>;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      sign: (certificateId: string, payload: any) => Promise<any>;
    };
  }
}

export const useCertificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);

  const fetchCertificates = useCallback(async () => {
    try {
      const certs =
        (await window.BryWebExtension?.listCertificates()) as Certificate[];
      const cert = certs?.filter(
        (certificate: Certificate) => certificate.name.length > 0
      );
      setCertificates(cert);
    } catch (error) {
      console.error('Error fetching certificates:', error);
    }
  }, []);

  useEffect(() => {
    fetchCertificates();
  }, [fetchCertificates]);

  return useMemo(
    () => ({
      certificates,
    }),
    [certificates]
  );
};
