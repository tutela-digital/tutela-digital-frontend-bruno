import { LoadingSpinner } from '@/components/spinner';
import useGetPlanos from '../hooks/useGetPlanos';
import useWizard, { Step } from '../hooks/useWizard';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/shared/hooks/use-toast';
import { useEffect } from 'react';

const formatarPreco = (valor: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor / 100); // valor de reais para centavos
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
        <LoadingSpinner size="large" color="accent" />
      </div>
    );

  return (
    <form id={Step.PLANO} onSubmit={handleSubmit}>
      <div className="my-10 flex w-full px-2 items-center justify-center mx-auto gap-6">
        {planos?.map(plano => (
          <Card
            className={`w-[300px] flex flex-col ${
              plano.id === planoId ? 'border-primary scale-110' : ''
            }`}
          >
            <CardHeader>
              <CardTitle>{plano.name}</CardTitle>
              <CardDescription>
                {formatarPreco(plano.amount)} por{' '}
                {formatarPeriodo(plano.interval)}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="list-disc list-inside space-y-2">
                <li>{plano.installments} parcelas</li>
                <li>{plano.trialPeriod} dias de teste grátis</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                type="button"
                className="w-full bg-[#825B3B] hover:bg-[#6A4A30] focus:ring-[#825B3B]/50"
                onClick={() => {
                  setPlano(plano);
                  setPlanoId(plano.id);
                }}
              >
                Escolher Plano
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </form>
  );
}
