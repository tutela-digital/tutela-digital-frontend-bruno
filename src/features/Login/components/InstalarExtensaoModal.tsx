import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import NiceModal, { useModal } from '@ebay/nice-modal-react';
import { useMemo } from 'react';

const InstalarExtensaoModal = NiceModal.create(() => {
  const modal = useModal();

  const detectBrowser = useMemo(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();

    if (userAgent.includes('firefox')) {
      return 'firefox';
    } else if (
      userAgent.includes('chrome') &&
      userAgent.includes('edg') === false
    ) {
      return 'chrome';
    } else {
      return 'other';
    }
  }, []);

  return (
    <Dialog open={modal.visible} onOpenChange={modal.hide}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-red-600">
            Extensão para Assinatura Digital não instalada
          </DialogTitle>
          <DialogDescription>
            {detectBrowser === 'chrome' && (
              <div className="space-y-4 w-full max-w-md">
                <p>Siga os passos para instalar a extensão da BRy no Chrome:</p>

                <ol className="list-decimal list-inside text-left space-y-2 bg-gray-50 p-4 rounded-lg">
                  <li>
                    <a
                      href="https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline hover:text-blue-800 transition-colors"
                    >
                      Clique aqui para acessar a Extensão no Chrome WebStore
                    </a>
                  </li>
                  <li>
                    Clique no botão <strong>USAR NO CHROME</strong>
                  </li>
                  <li>Volte para esta página e atualize a página</li>
                </ol>
              </div>
            )}

            {detectBrowser === 'firefox' && (
              <div className="space-y-4 w-full max-w-md">
                <p className="text-lg">
                  Siga os passos para instalar a extensão da BRy para Firefox:
                </p>
                <ol className="list-decimal list-inside text-left space-y-2 bg-gray-50 p-4 rounded-lg">
                  <a
                    href="https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Instalar Extensão no Firefox
                  </a>
                  <li>Volte para esta página e atualize a página</li>
                </ol>
              </div>
            )}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
});

export const showModalInstalarExtensao = () => {
  NiceModal.show(InstalarExtensaoModal);
};
