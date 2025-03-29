import { useMutation } from '@tanstack/react-query';
import { showDigitalSignatureExtensionModal } from '../components/DigitalSignatureExtensionModal';
import { showCertificateSelectorModal } from '../components/CertificateSelectorModal';
import type { Certificate } from '../components/CertificateSelectorModal';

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

export function useCertificateLogin() {
  return useMutation({
    mutationFn: async () => {
      if (!window.BryWebExtension) {
        throw new Error('Extensão não encontrada');
      }

      const isInstalled = await window.BryWebExtension.isExtensionInstalled();
      const isNativeModuleInstalled =
        await window.BryWebExtension.isNativeModuleInstalled();

      if (!isNativeModuleInstalled) {
        await window.BryWebExtension.promptUserToInstallNativeModule();
        throw new Error('Módulo nativo não instalado');
      }

      if (!isInstalled) {
        showDigitalSignatureExtensionModal();
        throw new Error('Extensão não instalada');
      }

      const certs = await window.BryWebExtension.listCertificates();
      return certs.filter((cert: Certificate) => cert.name.length > 0);
    },
    onSuccess: certificates => {
      showCertificateSelectorModal({ certificates });
    },
  });
}
