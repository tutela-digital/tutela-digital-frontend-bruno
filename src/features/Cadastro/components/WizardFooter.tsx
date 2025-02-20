import { Button } from 'primereact/button';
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
        label={isLoading ? 'Aguarde...' : isLast ? 'Concluir' : 'Próximo'}
        type="submit"
        form={step}
        disabled={isButtonDisabled}
        className="primary-button h-12 px-8 font-semibold"
      ></Button>
    </div>
  );
}
