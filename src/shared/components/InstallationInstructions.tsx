import { Button } from 'primereact/button';
import { Divider } from 'primereact/divider';

export interface InstallationInstructionsProps {
  /** Tipo do navegador detectado */
  detectBrowser: string;
  /** Links para instalação da extensão nos diferentes navegadores */
}

const BROWSER_LINKS = {
  chrome:
    'https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm',
  firefox:
    'https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador',
};

export const InstallationInstructions = ({
  detectBrowser,
}: InstallationInstructionsProps) => {
  const normalizedBrowser = detectBrowser.toLowerCase();
  const isChrome = normalizedBrowser === 'chrome';

  return (
    <div className="w-full">
      <div className="space-y-6">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                1
              </span>
              <span className="font-medium">Baixe a extensão</span>
            </div>

            <Button
              label={`Obter extensão para ${isChrome ? 'Chrome' : 'Firefox'}`}
              icon="pi pi-download"
              onClick={() =>
                window.open(
                  BROWSER_LINKS[isChrome ? 'chrome' : 'firefox'],
                  '_blank'
                )
              }
              className="primary-button w-full"
              size="large"
            />
            <Divider />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                2
              </span>
              <span className="font-medium">Confirme a instalação</span>
            </div>

            <p className="text-gray-600">
              Na nova janela que abrir, clique no botão{' '}
              <strong className="text-primary">
                {isChrome ? 'USAR NO CHROME' : 'ADICIONAR AO FIREFOX'}
              </strong>{' '}
              , caso esteja apenas desabilitada, clique no botão{' '}
              <strong className="text-primary">
                {isChrome ? 'ATIVAR AGORA' : 'ATIVAR'}
              </strong>
              {' para habilitar a extensão'}
            </p>
            <Divider />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                3
              </span>
              <span className="font-medium">Configure o módulo</span>
            </div>

            <p className="text-gray-600">
              Após a instalação, clique no ícone da extensão na barra de
              ferramentas do navegador e siga as instruções para instalar o
              módulo de Assinatura Digital
            </p>
            <Divider />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                4
              </span>
              <span className="font-medium">Finalize</span>
            </div>

            <Button
              label="Atualizar página"
              icon="pi pi-refresh"
              onClick={() => window.location.reload()}
              className="secondary-button bg-transparent w-full"
              size="large"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
