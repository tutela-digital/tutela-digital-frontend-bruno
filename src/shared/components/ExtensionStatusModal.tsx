import Bowser from 'bowser';
import { useExtensionStatus } from '../hooks/useExtensionStatus';
import { Dialog } from 'primereact/dialog';
import { InstallationInstructions } from './InstallationInstructions';
import { useEffect, useState } from 'react';
import { Divider } from 'primereact/divider';
import OtherBrowser from './OtherBrowser';

const ExtensionStatusModal = () => {
  const browser = Bowser.getParser(window.navigator.userAgent);
  const detectBrowser = browser.getBrowserName();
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
  const normalizedBrowser = detectBrowser.toLowerCase();
  if (normalizedBrowser !== 'chrome' && normalizedBrowser !== 'firefox') {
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
          <span>
            A extensão da BRy para certificado digital não está instalada ou
            está desabilitada no seu navegador. Siga as instruções abaixo para
            instalar no <b> Google Chrome</b> ou <b>Mozilla Firefox</b>, demais
            navegadores não são suportados.
          </span>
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
