import useGetPlanos from '../hooks/useGetPlanos';
import useWizard, { Step } from '../hooks/useWizard';
import { Button } from 'primereact/button';
import { useToast } from '@/shared/hooks/use-toast';
import { useEffect } from 'react';
import { Card } from 'primereact/card';
import { ProgressSpinner } from 'primereact/progressspinner';

const formatarPreco = (valor: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor / 100);
};

const formatarPeriodo = (intervalo: string) => {
  switch (intervalo) {
    case 'month':
      return 'mês';
    case 'year':
      return 'ano';
    case 'Monthly':
      return 'mês';
    default:
      return intervalo;
  }
};

export default function PlanoStep() {
  const { toast } = useToast();
  const { data: planos, isLoading, isError } = useGetPlanos();
  const { gotToNextStep, setPlanoId, planoId, setPlano } = useWizard();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planoId) {
      toast({
        title: 'Selecione um plano',
        description: 'Por favor, selecione um plano para continuar',
        variant: 'destructive',
      });
      return;
    }
    gotToNextStep();
  };

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao carregar planos',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        {/* TODO: Ajustar cor */}
        <ProgressSpinner className="w-12 h-12" />
      </div>
    );

  return (
    <form id={Step.PLANO} onSubmit={handleSubmit}>
      <div className="py-10 flex w-full  items-center justify-center gap-6">
        {planos?.map(plano => (
          <Card
            key={plano.id}
            className={`w-72 ${
              plano.id === planoId ? 'border-2 border-primary' : ''
            }`}
            title={plano.name}
            subTitle={`${formatarPreco(plano.amount)} por ${formatarPeriodo(
              plano.interval
            )}`}
          >
            <ul className="list-disc list-inside space-y-2">
              <li>{plano.installments} parcelas</li>
              <li>{plano.trialPeriod} dias de teste grátis</li>
            </ul>
            <div className="mt-4">
              <Button
                label="Escolher Plano"
                type="button"
                className="w-full primary-button"
                onClick={() => {
                  setPlano(plano);
                  setPlanoId(plano.id);
                }}
              />
            </div>
          </Card>
        ))}
      </div>
    </form>
  );
}
