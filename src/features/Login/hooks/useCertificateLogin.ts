import { useMutation } from '@tanstack/react-query';
import { showModalInstalarExtensao } from '../components/InstalarExtensaoModal';
import { showModalSelecionarCert } from '../components/SelecionarCert';
import type { Certificate } from '../components/SelecionarCert';

declare global {
  interface Window {
    BryWebExtension?: {
      isExtensionInstalled: () => Promise<boolean>;
      listCertificates: () => Promise<Certificate[]>;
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

      if (!isInstalled) {
        showModalInstalarExtensao();
        throw new Error('Extensão não instalada');
      }

      const certs = await window.BryWebExtension.listCertificates();
      return certs.filter((cert: Certificate) => cert.name.length > 0);
    },
    onSuccess: certificates => {
      showModalSelecionarCert({ certificates });
    },
  });
}
