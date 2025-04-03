import { Message } from 'primereact/message';
import { Button } from 'primereact/button';
import { ExtensionStatusProps } from '../types';

export const ExtensionStatus = ({
  isInstalled,
  isNativeModuleInstalled,
  detectBrowser,
}: ExtensionStatusProps) => {
  if (!isInstalled) {
    return (
      <div className="p-3 border-round bg-red-50">
        <Message
          severity="error"
          content={
            <div className="flex flex-column gap-2">
              <span className="font-semibold">Extensão não encontrada</span>
              <span>
                A extensão da BRy não está instalada ou está desabilitada no seu
                navegador. Siga as instruções abaixo para instalar.
              </span>
            </div>
          }
          className="w-full"
          style={{ border: 'none', background: 'transparent' }}
        />
      </div>
    );
  }

  if (detectBrowser === 'other') {
    return (
      <div className="p-3 border-round bg-yellow-50">
        <Message
          severity="warn"
          content={
            <div className="flex flex-column gap-2">
              <span className="font-semibold">Navegador não suportado</span>
              <span>
                Por favor, use o Google Chrome ou Mozilla Firefox para instalar
                a extensão da BRy.
              </span>
            </div>
          }
          className="w-full"
          style={{ border: 'none', background: 'transparent' }}
        />
      </div>
    );
  }

  if (!isNativeModuleInstalled) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <div className="p-3 border-round bg-yellow-50">
          <Message
            severity="warn"
            content={
              <div className="flex flex-column gap-2">
                <span className="font-semibold">
                  Módulo de Assinatura Digital necessário
                </span>
                <span>
                  A extensão está instalada, mas precisamos instalar o módulo de
                  Assinatura Digital para continuar.
                </span>
              </div>
            }
            className="w-full"
            style={{ border: 'none', background: 'transparent' }}
          />
        </div>
        <Button
          label="Instalar Módulo de Assinatura Digital"
          icon="pi pi-download"
          onClick={() =>
            window.BryWebExtension?.promptUserToInstallNativeModule()
          }
          className="p-button-primary w-full"
          size="large"
        />
      </div>
    );
  }

  return null;
};
