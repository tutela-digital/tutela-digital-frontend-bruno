import Bowser from 'bowser';
import { useExtensionStatus } from '../hooks/useExtensionStatus';
import { Dialog } from 'primereact/dialog';
import { InstallationInstructions } from './InstallationInstructions';
import { useState } from 'react';

const ExtensionStatusModal = () => {
  const browser = Bowser.getParser(window.navigator.userAgent);
  const detectBrowser = browser.getBrowserName();
  const statusExtension = useExtensionStatus();
  const [visible, setVisible] = useState(true);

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
        className="max-w-xl"
      >
        <div className="flex flex-col gap-4">
          <span>
            A extensão da BRy para certificado digital não está instalada ou
            está desabilitada no seu navegador. Siga as instruções abaixo para
            instalar no <b> Google Chrome</b> ou <b>Mozilla Firefox</b>, demais
            navegadores não são suportados.
          </span>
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
