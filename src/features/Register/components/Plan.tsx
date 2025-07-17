import { useEffect } from 'react';

import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { ProgressSpinner } from 'primereact/progressspinner';

import { useToast } from '@/shared/hooks/use-toast';

import useGetPlans from '../hooks/useGetPlans';
import useWizard, { Step } from '../hooks/useWizard';

const formatPrice = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value / 100);
};

const formatPeriod = (range: string) => {
  switch (range) {
    case 'month':
      return 'mês';
    case 'year':
      return 'ano';
    case 'Monthly':
      return 'mês';
    default:
      return range;
  }
};

export default function PlanStep() {
  const { toast } = useToast();
  const { data: plans, isLoading, isError } = useGetPlans();
  const { gotToNextStep, setPlanId, planId, setPlan } = useWizard();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planId) {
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
        {plans?.map(plano => (
          <Card
            key={plano.id}
            className={`w-72 ${
              plano.id === planId ? 'border-2 border-primary' : ''
            }`}
            title={plano.name}
            subTitle={`${formatPrice(plano.amount)} por ${formatPeriod(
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
                  setPlan(plano);
                  setPlanId(plano.id);
                }}
              />
            </div>
          </Card>
        ))}
      </div>
    </form>
  );
}
