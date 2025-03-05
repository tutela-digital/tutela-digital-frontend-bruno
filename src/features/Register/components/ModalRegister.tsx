import NiceModal, { useModal } from '@ebay/nice-modal-react';
import useWizard, { Step } from '../hooks/useWizard';
import WizardContent from './WizardContent';
import WizardMenu from './WizardMenu';
import Portal from '../../../shared/components/Portal';
import { useEffect } from 'react';

export interface ModalRegisterProps {
  email?: string;
  continuation?: Step;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ModalRegister = NiceModal.create((_: ModalRegisterProps) => {
  const { step, setStep } = useWizard();
  // Caso seja continuação de cadastro, seta o passo
  useEffect(() => {
    if (_.continuation) {
      setStep(_.continuation);
    }
  }, [_.continuation, setStep]);

  const modal = useModal();

  if (!modal.visible) return null;

  return (
    <Portal>
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <div
          className="backdrop-blur-sm bg-black/30 absolute inset-0"
          onClick={modal.hide}
        ></div>
        <div className="bg-white p-6 rounded-lg shadow-lg z-10 w-full max-w-6xl">
          <h2 className="text-2xl font-bold">Cadastro</h2>
          <div className="border-y border-gray-100 my-4"></div>
          <WizardMenu />
          <div className="border-y border-gray-100 my-4"></div>
          <WizardContent step={step} />
        </div>
      </div>
    </Portal>
  );
});

// eslint-disable-next-line react-refresh/only-export-components
export const showModalRegister = (props: ModalRegisterProps) =>
  NiceModal.show(ModalRegister, props);

export default ModalRegister;
