import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Dialog } from 'primereact/dialog';

import { InstallationInstructions } from '@/shared/components/InstallationInstructions';
import { OtherBrowser } from '@/shared/components/OtherBrowser';
import { useBrowserDetection } from '@/shared/hooks/useBrowserDetection';

const DigitalSignatureExtensionModal = NiceModal.create(() => {
  const modal = useModal();
  const { name, isSupported } = useBrowserDetection();

  const renderContent = () => {
    if (!isSupported) {
      return <OtherBrowser />;
    }
    return <InstallationInstructions browser={name as 'chrome' | 'firefox'} />;
  };

  return (
    <Dialog
      visible={modal.visible}
      onHide={modal.hide}
      header="Instale a extensão de Assinatura Digital"
      className="w-full max-w-lg"
      modal
      closeOnEscape
      dismissableMask
    >
      {renderContent()}
    </Dialog>
  );
});

export const showDigitalSignatureExtensionModal = () => {
  NiceModal.show(DigitalSignatureExtensionModal);
};

export default DigitalSignatureExtensionModal;
