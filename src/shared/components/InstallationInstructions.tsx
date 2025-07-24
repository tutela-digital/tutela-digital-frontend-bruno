import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';

import { EXTENSION_LINKS,EXTENSION_MESSAGES } from '../constants/extension';

import { InstallationStep } from './InstallationStep';

export interface InstallationInstructionsProps {
  /** Tipo do navegador detectado */
  detectBrowser: string;
}

export const InstallationInstructions = ({
  detectBrowser,
}: InstallationInstructionsProps) => {
  const normalizedBrowser = detectBrowser.toLowerCase();
  const isChrome = normalizedBrowser === 'chrome';

  return (
    <div className="w-full">
      <div className="space-y-6">
        <div className="flex flex-col gap-6">
          <InstallationStep
            stepNumber={1}
            title={EXTENSION_MESSAGES.DOWNLOAD_EXTENSION}
          >
            <Button
              label={`Obter extensão para ${isChrome ? 'Chrome' : 'Firefox'}`}
              icon="pi pi-download"
              onClick={() =>
                window.open(
                  EXTENSION_LINKS[isChrome ? 'chrome' : 'firefox'],
                  '_blank'
                )
              }
              className="primary-button w-full"
              size="large"
            />
            <Divider />
          </InstallationStep>

          <InstallationStep
            stepNumber={2}
            title={EXTENSION_MESSAGES.CONFIRM_INSTALLATION}
          >
            <p className="text-gray-600">
              Na nova janela que abrir, clique no botão{' '}
              <strong className="text-primary">
                {isChrome
                  ? EXTENSION_MESSAGES.BUTTON_LABELS.CHROME.INSTALL
                  : EXTENSION_MESSAGES.BUTTON_LABELS.FIREFOX.INSTALL}
              </strong>{' '}
              , caso esteja apenas desabilitada, clique no botão{' '}
              <strong className="text-primary">
                {isChrome
                  ? EXTENSION_MESSAGES.BUTTON_LABELS.CHROME.ACTIVATE
                  : EXTENSION_MESSAGES.BUTTON_LABELS.FIREFOX.ACTIVATE}
              </strong>
              {' para habilitar a extensão'}
            </p>
            <Divider />
          </InstallationStep>

          <InstallationStep
            stepNumber={3}
            title={EXTENSION_MESSAGES.CONFIGURE_MODULE}
          >
            <p className="text-gray-600">
              {EXTENSION_MESSAGES.CONFIGURE_MODULE_INSTRUCTIONS}
            </p>
            <Divider />
          </InstallationStep>

          <InstallationStep stepNumber={4} title={EXTENSION_MESSAGES.FINALIZE}>
            <Button
              label="Atualizar página"
              icon="pi pi-refresh"
              onClick={() => window.location.reload()}
              className="secondary-button bg-transparent w-full"
              size="large"
            />
          </InstallationStep>
        </div>
      </div>
    </div>
  );
};
