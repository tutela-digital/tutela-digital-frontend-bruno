import { BROWSER_LINKS } from '@/shared/constants/extension';

import { InstallationStep } from './InstallationStep';

interface InstallationInstructionsProps {
  browser: 'chrome' | 'firefox';
}

export function InstallationInstructions({ browser }: InstallationInstructionsProps) {
  const isChrome = browser === 'chrome';
  const browserName = isChrome ? 'Chrome' : 'Firefox';
  const storeName = isChrome ? 'USAR NO CHROME' : 'ADICIONAR AO FIREFOX';

  return (
    <div className="w-full">
      <div className="space-y-4">
        <p>Siga os passos para instalar a extensão da BRy no {browserName}:</p>
        <ol className="flex list-none flex-col gap-4">
          <InstallationStep
            stepNumber={1}
            text={`Clique aqui para obter a extensão do ${browserName}`}
            buttonOptions={{
              label: `Obter extensão do ${browserName}`,
              icon: 'pi pi-download',
              onClick: () => window.open(BROWSER_LINKS[browser], '_blank'),
            }}
          />
          <InstallationStep
            stepNumber={2}
            text={`Clique no botão <strong>${storeName}</strong>`}
          />
          <InstallationStep
            stepNumber={3}
            text="Após instalar a extensão, clique no ícone dela e siga os passos para instalar o módulo de Assinatura Digital"
          />
          <InstallationStep stepNumber={4} text="Volte para esta página e atualize" />
        </ol>
      </div>
    </div>
  );
}