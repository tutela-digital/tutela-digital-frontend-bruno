import useModalCadastro from "../hooks/useModalCadastro";
import useWizard from "../hooks/useWizard";
import WizardContent from "./WizardContent";
import WizardFooter from "./WizardFooter";
import WizardMenu from "./WizardMenu";

const ModalCadastro = () => {
  const { step } = useWizard();

  const { isOpen, closeModal } = useModalCadastro();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={closeModal}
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
  );
};

export default ModalCadastro;
