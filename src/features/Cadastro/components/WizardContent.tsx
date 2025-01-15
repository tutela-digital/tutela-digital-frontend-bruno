import { useState, useEffect } from 'react';
import { Step } from '../hooks/useWizard';
import DadosPessoais from './DadosPessoais';
import Plano from './Plano';
import Agendamento from './Agendamento';
import Certificado from './Certificado';
import Pagamento from './Pagamento';
import WizardFooter from './WizardFooter';
import useCadastrarDadosPessoais from '../hooks/useCadastrarDadosPessoais';
import { usePagamento } from '../hooks/usePagamento';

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

  const { cadastrarDadosPessoais, cadastrandoDadosPessoais } =
    useCadastrarDadosPessoais();

  const { isPagando, pagar } = usePagamento();

  const isLoading = cadastrandoDadosPessoais || isPagando;

  return (
    <div>
      <div className="relative min-h-72">
        <div
          className={`min-h-72 transition-opacity duration-300 ${
            isFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            className={`${fadeStep === Step.DADOS_PESSOAIS ? '' : 'hidden'} min-h-72`}
          >
            <DadosPessoais onSubmit={cadastrarDadosPessoais} />
          </div>
          <div
            className={`${fadeStep === Step.PLANO ? '' : 'hidden'} min-h-72`}
          >
            {fadeStep === Step.PLANO && <Plano />}
          </div>
          <div
            className={`${fadeStep === Step.PAGAMENTO ? '' : 'hidden'} min-h-72`}
          >
            <Pagamento onSubmit={pagar} />
          </div>
          <div
            className={`${fadeStep === Step.CERTIFICADO ? '' : 'hidden'} min-h-72`}
          >
            {fadeStep === Step.CERTIFICADO ? <Certificado /> : null}
          </div>
          <div
            className={`${fadeStep === Step.AGENDAMENTO ? '' : 'hidden'} min-h-72`}
          >
            <Agendamento />
          </div>
        </div>
      </div>
      <div className="border-y border-gray-100 my-4"></div>
      <WizardFooter isLoading={isLoading} />
    </div>
  );
}
