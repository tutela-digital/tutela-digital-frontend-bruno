import { Button } from 'primereact/button';
import { ProgressSpinner } from 'primereact/progressspinner';

import { PlanHeader } from './PlanHeader';

interface PlanStatusProps {
  isLoading: boolean;
  isEmpty: boolean;
}

export const PlanStatus = ({ isLoading, isEmpty }: PlanStatusProps) => {
  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <ProgressSpinner className="h-12 w-12" strokeWidth="3" />
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <PlanHeader
          title="Escolha seu Plano"
          subtitle="Selecione o plano que melhor atende às suas necessidades"
        />
        <div className="py-8 text-center">
          <p className="text-gray-500">Nenhum plano disponível no momento.</p>
          <Button
            label="Recarregar"
            icon="pi pi-refresh"
            className="mt-4"
            onClick={() => window.location.reload()}
          />
        </div>
      </div>
    );
  }

  return null;
};
