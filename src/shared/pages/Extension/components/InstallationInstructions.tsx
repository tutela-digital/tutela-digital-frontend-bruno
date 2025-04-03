import { Button } from 'primereact/button';
import { InstallationInstructionsProps } from '../types';

export const InstallationInstructions = ({
  isInstalled,
  detectBrowser,
  browserLinks,
}: InstallationInstructionsProps) => {
  if (!isInstalled) {
    const isChrome = detectBrowser === 'chrome';

    return (
      <div className="w-full">
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <i className="pi pi-download text-2xl text-primary"></i>
            <h2 className="text-xl font-semibold m-0">
              Instale a extensão da BRy no {isChrome ? 'Chrome' : 'Firefox'}
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <div className="step-item">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                  1
                </span>
                <span className="font-medium">Baixe a extensão</span>
              </div>
              <div className="ml-11">
                <Button
                  label={`Obter extensão para ${isChrome ? 'Chrome' : 'Firefox'}`}
                  icon="pi pi-download"
                  onClick={() =>
                    detectBrowser !== 'other'
                      ? window.open(
                          browserLinks[
                            detectBrowser as keyof typeof browserLinks
                          ],
                          '_blank'
                        )
                      : undefined
                  }
                  className="primary-button w-full"
                  size="large"
                />
              </div>
            </div>

            <div className="step-item">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                  2
                </span>
                <span className="font-medium">Confirme a instalação</span>
              </div>
              <div className="ml-11">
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
              </div>
            </div>

            <div className="step-item">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                  3
                </span>
                <span className="font-medium">Configure o módulo</span>
              </div>
              <div className="ml-11">
                <p className="text-gray-600">
                  Após a instalação, clique no ícone da extensão na barra de
                  ferramentas do navegador e siga as instruções para instalar o
                  módulo de Assinatura Digital
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary text-white text-lg font-medium rounded-full">
                  4
                </span>
                <span className="font-medium">Finalize</span>
              </div>
              <div className="ml-11">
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
      </div>
    );
  }

  return null;
};
