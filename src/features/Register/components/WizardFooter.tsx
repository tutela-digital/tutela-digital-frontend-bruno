import { Button } from 'primereact/button';

import useWizard, { Step, steps } from '../hooks/useWizard';

export interface WizardFooterProps {
  isLoading?: boolean;
}

export default function WizardFooter({ isLoading }: WizardFooterProps) {
  const { step, planId: planoId, gotToPrevStep } = useWizard();

  const isLast = steps.find(s => s.value === step)?.id === 5;
  const isPlanStep = step === Step.PLANO;
  const isButtonDisabled = isLoading || (isPlanStep && !planoId);
  const isBackButtonHidden =
    step === Step.PLANO ||
    step === Step.AGENDAMENTO ||
    step === Step.CERTIFICADO;

  return (
    <div
      className={`flex ${isBackButtonHidden ? 'justify-end' : 'justify-between'}`}
    >
      {!isBackButtonHidden && (
        <Button
          label="Voltar"
          type="button"
          onClick={gotToPrevStep}
          disabled={step === Step.DADOS_PESSOAIS}
          className="secondary-button bg-transparent h-12 px-8 font-semibold"
        />
      )}
      <Button
        label={isLoading ? 'Aguarde...' : isLast ? 'Concluir' : 'Próximo'}
        type="submit"
        form={step}
        disabled={isButtonDisabled}
        className="primary-button h-12 px-8 font-semibold"
      />
    </div>
  );
}
