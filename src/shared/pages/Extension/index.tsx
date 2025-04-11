import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExtensionStatus } from '../../hooks/useExtensionStatus';
import { ExtensionStatus } from './components/ExtensionStatus';
import { InstallationInstructions } from './components/InstallationInstructions';
import { BrowserType } from './types';

const BROWSER_LINKS = {
  chrome:
    'https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm',
  firefox:
    'https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador',
} as const;

declare global {
  interface Navigator {
    userAgentData?: {
      brands?: Array<{ brand: string; version: string }>;
    };
  }
}

/**
 * Página de configuração da extensão da BRy
 * Guia o usuário através do processo de instalação da extensão e do módulo nativo
 */
const Extension = () => {
  const extensionStatus = useExtensionStatus();
  const navigate = useNavigate();

  const detectBrowser = useMemo<BrowserType>(() => {
    const uaData = navigator.userAgentData;

    if (!uaData) return 'other';

    const brands = uaData.brands?.map(b => b.brand.toLowerCase()) ?? [];

    console.log(brands);

    if (brands.includes('firefox')) return 'firefox';
    if (brands.includes('chrome') && !brands.includes('edge')) return 'chrome';

    return 'other';
  }, []);

  useEffect(() => {
    if (
      extensionStatus.isInstalled &&
      extensionStatus.isNativeModuleInstalled &&
      (detectBrowser === 'chrome' || detectBrowser === 'firefox')
    ) {
      navigate('/');
    }
  }, [extensionStatus, navigate, detectBrowser]);

  return (
    <div className="flex w-full justify-center p-4">
      <div className="flex flex-col gap-6 w-full max-w-3xl">
        <div className="text-center mb-4">
          <h1 className="text-3xl font-semibold mb-3">
            Bem-vindo a Tutela Digital!
          </h1>
          <p className="text-lg text-gray-600">
            Para começar a usar a Tutela Digital, vamos configurar seu ambiente
            em poucos passos.
          </p>
        </div>

        <div className="card p-4 border-round shadow-2">
          <div className="flex align-items-center gap-3 mb-3">
            <i className="pi pi-info-circle text-2xl text-primary"></i>
            <h2 className="text-xl m-0">Status da Instalação</h2>
          </div>
          <ExtensionStatus
            isInstalled={extensionStatus.isInstalled}
            isNativeModuleInstalled={extensionStatus.isNativeModuleInstalled}
            detectBrowser={detectBrowser}
          />
        </div>

        <div className="card p-4 border-round shadow-2">
          <InstallationInstructions
            isInstalled={extensionStatus.isInstalled}
            detectBrowser={detectBrowser}
            browserLinks={BROWSER_LINKS}
          />
        </div>
      </div>
    </div>
  );
};

export default Extension;
