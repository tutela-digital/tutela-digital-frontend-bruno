import { Button } from '@/components/ui/button';
import useModalCadastro from '../hooks/useModalCadastro';
import useWizard, { Step, steps } from '../hooks/useWizard';

export interface WizardFooterProps {
  isLoading?: boolean;
  currentForm?: string;
}

export default function WizardFooter({
  isLoading,
  currentForm,
}: WizardFooterProps) {
  const { gotToNextStep, gotToPrevStep, step, setStep } = useWizard();
  const { closeModal } = useModalCadastro();

  const isFirst = steps.find(s => s.value === step)?.id === 1;
  const isLast = steps.find(s => s.value === step)?.id === 5;

  return (
    <div className="flex justify-end">
      <Button
        className="text-center w-auto block mr-4 py-1 bg-white text-primary border-primary border-2 rounded-3xl"
        onClick={gotToPrevStep}
        disabled={isFirst}
      >
        Voltar
      </Button>
      <Button
        type="submit"
        form={currentForm}
        disabled={isLoading}
        className="text-center w-auto block py-1 border-primary bg-primary border-2 rounded-3xl"
        onClick={() => {
          if (isLast) {
            setStep(Step.DADOS_PESSOAIS);
            closeModal();
          } else {
            gotToNextStep();
          }
        }}
      >
        {isLast ? 'Concluir' : 'Próximo'}
      </Button>
    </div>
  );
}
