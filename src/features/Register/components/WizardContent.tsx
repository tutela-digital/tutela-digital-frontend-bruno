import { useEffect, useState } from 'react';

import { usePayment } from '../hooks/usePayment';
import useRegisterPersonalData from '../hooks/useRegisterPersonalData';
import { Step } from '../hooks/useWizard';

import Certificate from './Certificate';
import Payment from './Payment';
import PersonalData from './PersonalData';
import Plano from './Plan';
import Scheduling from './Scheduling';
import WizardFooter from './WizardFooter';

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

  const { registerPersonalData, registeringPersonalData } =
    useRegisterPersonalData();

  const { isPaying, pay } = usePayment();

  const isLoading = registeringPersonalData || isPaying;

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
            <PersonalData onSubmit={registerPersonalData} />
          </div>
          <div
            className={`${fadeStep === Step.PLANO ? '' : 'hidden'} min-h-72`}
          >
            {fadeStep === Step.PLANO && <Plano />}
          </div>
          <div
            className={`${fadeStep === Step.PAGAMENTO ? '' : 'hidden'} min-h-72`}
          >
            <Payment onSubmit={pay} />
          </div>
          <div
            className={`${fadeStep === Step.CERTIFICADO ? '' : 'hidden'} min-h-72`}
          >
            {fadeStep === Step.CERTIFICADO ? <Certificate /> : null}
          </div>
          <div
            className={`${fadeStep === Step.AGENDAMENTO ? '' : 'hidden'} min-h-72`}
          >
            <Scheduling />
          </div>
        </div>
      </div>
      <div className="my-4 border-y border-gray-100"></div>
      <WizardFooter isLoading={isLoading} />
    </div>
  );
}
