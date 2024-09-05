import Button from '../../Login/components/Button';
import useModalCadastro from '../hooks/useModalCadastro';
import useWizard, { Step, steps } from '../hooks/useWizard';

export default function WizardFooter() {

  const { gotToNextStep, gotToPrevStep, step, setStep } = useWizard();
  const { closeModal } = useModalCadastro();

  const isFirst = steps.find(s => s.value === step)?.id === 1;
  const isLast = steps.find(s => s.value === step)?.id === 5;

  return (
    <div className="flex justify-end">
      <Button
        title="Voltar"
        className="text-center w-auto block mr-4 py-1 bg-white text-primary border-primary border-2"
        onClick={gotToPrevStep}
        disabled={isFirst}
      />
      <Button
        title={isLast ? "Salvar dados" : "Próximo"}
        className="text-center w-auto block py-1 border-primary border-2"
        onClick={() => {
          if (isLast) {
            setStep(Step.DADOS_PESSOAIS)
            closeModal();
          } else {
            gotToNextStep();
          }
        }}
      />
    </div>
  )
}
