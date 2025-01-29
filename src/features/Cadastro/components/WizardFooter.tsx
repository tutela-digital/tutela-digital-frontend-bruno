import { Button } from '@/components/ui/button';
import useWizard, { Step, steps } from '../hooks/useWizard';

export interface WizardFooterProps {
  isLoading?: boolean;
}

export default function WizardFooter({ isLoading }: WizardFooterProps) {
  const { step, planoId } = useWizard();

  const isLast = steps.find(s => s.value === step)?.id === 5;
  const isPlanoStep = step === Step.PLANO;
  const isButtonDisabled = isLoading || (isPlanoStep && !planoId);

  return (
    <div className="flex justify-end">
      <Button
        type="submit"
        form={step}
        disabled={isButtonDisabled}
        className="text-center w-auto block py-1 border-primary bg-primary border-2 rounded-3xl"
      >
        {isLoading ? 'Aguarde...' : isLast ? 'Concluir' : 'Próximo'}
      </Button>
    </div>
  );
}
