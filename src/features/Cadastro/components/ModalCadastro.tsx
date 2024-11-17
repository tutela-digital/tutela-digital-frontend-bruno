import NiceModal, { useModal } from "@ebay/nice-modal-react";
import useWizard from "../hooks/useWizard";
import WizardContent from "./WizardContent";
import WizardFooter from "./WizardFooter";
import WizardMenu from "./WizardMenu";
import Portal from "../../../shared/components/Portal";

export interface ModalCadastroProps {
  email: string;
}

const ModalCadastro = NiceModal.create((props: ModalCadastroProps) => {
  const { step } = useWizard();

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
          <div className="border-y border-gray-100 my-4"></div>
          <WizardFooter />
        </div>
      </div>
    </Portal>
  );
});

// eslint-disable-next-line react-refresh/only-export-components
export const showModalCadastro = (props: ModalCadastroProps) => NiceModal.show(ModalCadastro, props);
  
export default ModalCadastro;
