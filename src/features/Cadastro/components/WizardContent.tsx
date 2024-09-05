import { useState, useEffect } from 'react';
import { Step } from '../hooks/useWizard';
import DadosPessoais from './DadosPessoais';
import Plano from './Plano';
import Agendamento from './Agendamento';
import Certificado from './Certificado';
import Pagamento from './Pagamento';

export default function WizardContent({ step }: { step: Step }) {
  const [fadeStep, setFadeStep] = useState(step);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (fadeStep !== step) {
      setIsFading(true);
      const timeout = setTimeout(() => {
        setFadeStep(step);
        setIsFading(false);
      }, 300);

      return () => clearTimeout(timeout);
    }
  }, [step, fadeStep]);

  return (
    <div className="relative min-h-72">
      <div
        className={`transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'
          }`}
      >
        <div className={`${fadeStep === Step.DADOS_PESSOAIS ? '' : 'hidden'}`}>
          <DadosPessoais />
        </div>
        <div className={`${fadeStep === Step.PLANO ? '' : 'hidden'}`}>
          <Plano />
        </div>
        <div className={`${fadeStep === Step.AGENDAMENTO ? '' : 'hidden'}`}>
          <Agendamento />
        </div>
        <div className={`${fadeStep === Step.CERTIFICADO ? '' : 'hidden'}`}>
          <Certificado />
        </div>
        <div className={`${fadeStep === Step.PAGAMENTO ? '' : 'hidden'}`}>
          <Pagamento />
        </div>
      </div>
    </div>
  );
}
