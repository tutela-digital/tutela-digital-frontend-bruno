import { useEffect, useState } from 'react';

import { Dialog } from 'primereact/dialog';
import { Divider } from 'primereact/divider';

import { EXTENSION_MESSAGES } from '../constants/extension';
import { useBrowserDetection } from '../hooks/useBrowserDetection';
import { useExtensionStatus } from '../hooks/useExtensionStatus';

import { InstallationInstructions } from './InstallationInstructions';
import OtherBrowser from './OtherBrowser';

const ExtensionStatusModal = () => {
  const { name: detectBrowser, isSupported } = useBrowserDetection();
  const statusExtension = useExtensionStatus();
  const [visible, setVisible] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Pequeno delay para garantir que o status da extensão seja verificado
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [statusExtension]);

  if (isLoading) {
    return null;
  }
  if (!isSupported) {
    return <OtherBrowser />;
  }

  if (statusExtension.isInstalled && statusExtension.isNativeModuleInstalled) {
    return null;
  }

  if (!statusExtension.isInstalled && !statusExtension.isNativeModuleInstalled)
    return (
      <Dialog
        header="Extensão não encontrada"
        onHide={() => {
          setVisible(visible => !visible);
        }}
        visible={visible}
        className="max-w-2xl"
      >
        <div className="flex flex-col gap-4">
          <span>{EXTENSION_MESSAGES.EXTENSION_NOT_FOUND}</span>
          <Divider />
          <InstallationInstructions detectBrowser={detectBrowser} />
        </div>
      </Dialog>
    );

  if (!statusExtension.isNativeModuleInstalled && statusExtension.isInstalled) {
    window.BryWebExtension?.promptUserToInstallNativeModule();
  }

  return null;
};

export default ExtensionStatusModal;
