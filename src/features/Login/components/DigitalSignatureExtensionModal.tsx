import { useMemo } from 'react';

import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { Message } from 'primereact/message';

const BROWSER_LINKS = {
  chrome:
    'https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm',
  firefox:
    'https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador',
};

const DigitalSignatureExtensionModal = NiceModal.create(() => {
  const modal = useModal();

  const detectBrowser = useMemo(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes('firefox')) return 'firefox';
    if (userAgent.includes('chrome') && !userAgent.includes('edg'))
      return 'chrome';
    return 'other';
  }, []);

  const renderInstructions = () => {
    if (detectBrowser === 'other') {
      return (
        <Message
          severity="warn"
          text="Desculpe, mas seu navegador não é suportado. Por favor, use o Chrome ou o Firefox para instalar a extensão."
          className="w-full"
        />
      );
    }

    const isChrome = detectBrowser === 'chrome';

    return (
      <div className="w-full">
        <div className="space-y-4">
          <p>
            Siga os passos para instalar a extensão da BRy no{' '}
            {isChrome ? 'Chrome' : 'Firefox'}:
          </p>

          <ol className="list-none flex flex-col gap-4">
            <li className="flex items-center gap-2">
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full">
                1
              </span>
              <Button
                label={`Clique aqui para obter a extensão do ${isChrome ? 'Chrome' : 'Firefox'}`}
                icon="pi pi-download"
                onClick={() =>
                  window.open(BROWSER_LINKS[detectBrowser], '_blank')
                }
                link
                className="text-slate-600 px-0 h-1"
                iconPos="right"
              />
            </li>

            {isChrome && (
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full">
                  2
                </span>
                <span>
                  Clique no botão <strong>USAR NO CHROME</strong>
                </span>
              </li>
            )}
            {!isChrome && (
              <li className="flex items-center gap-2">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full">
                  2
                </span>
                <span>
                  Clique no botão <strong>ADICIONAR AO FIREFOX</strong>
                </span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full">
                3
              </span>
              <span>
                Após instalar a extensão, clique no ícone dela e siga os passos
                para instalar o módulo de Assinatura Digital
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-primary text-white rounded-full">
                4
              </span>
              <span>Volte para esta página e atualize</span>
            </li>
          </ol>
        </div>
      </div>
    );
  };

  return (
    <Dialog
      visible={modal.visible}
      onHide={modal.hide}
      header={
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">
            Instale a extensão de Assinatura Digital
          </span>
        </div>
      }
      className="w-full max-w-lg"
      modal
      closeOnEscape
      dismissableMask
    >
      {renderInstructions()}
    </Dialog>
  );
});

// eslint-disable-next-line react-refresh/only-export-components
export const showDigitalSignatureExtensionModal = () => {
  NiceModal.show(DigitalSignatureExtensionModal);
};

export default DigitalSignatureExtensionModal;
