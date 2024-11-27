import Button from "./Button";
import PinInput from "./PinCode";
import useModalMFA from "../hooks/useModalMFA";
import { useNavigate } from "react-router-dom";
import { Paths } from "../../../infra/paths";

const ModalMFA = () => {
  const { isOpen, closeModal } = useModalMFA();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="backdrop-blur-sm bg-black/30 absolute inset-0"
        onClick={closeModal}
      ></div>
      <div className="bg-white p-6 rounded-lg shadow-lg z-10 max-w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Confirme seu celular
        </h2>
        <p className="mb-4 text-center text-md">
          Enviamos um código de 6 dígitos via SMS para o número{" "}
          <span className="text-blue-600 font-bold"> (XX) 9 XXXX-XXXX</span>
        </p>
        <PinInput />
        <Button
          title="Enviar código por e-mail"
          className="text-center w-auto block mx-auto mt-4 py-1 bg-white text-primary border-primary border-2"
        />
        <Button
          title="Validar código de ativação"
          className="text-center w-auto block mx-auto mt-4 py-1 border-primary border-2"
          onClick={() => {
            closeModal();
            navigate(Paths.HOME);
          }}
        />
      </div>
    </div>
  );
};

export default ModalMFA;
