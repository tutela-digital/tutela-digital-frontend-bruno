import Button from "../Login/components/Button";
import Input from "../Login/components/Input";
import useModalCadastro from "./hooks/useModalCadastro";

const ModalCadastro = () => {

  const { isOpen, closeModal } = useModalCadastro();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="backdrop-blur-sm bg-black/30 absolute inset-0" onClick={closeModal}></div>
      <div className="bg-white p-6 rounded-lg shadow-lg z-10 w-full max-w-4xl">
        <h2 className="text-2xl font-bold">Cadastro</h2>
        <div className="border-y border-gray-100 my-4"></div>
        <ol className="items-center w-full space-y-4 sm:flex sm:space-x-8 sm:space-y-0 rtl:space-x-reverse">
          <li className="flex items-center text-blue-600 dark:text-blue-500 space-x-2.5 rtl:space-x-reverse">
            <span className="flex items-center justify-center w-8 h-8 border border-blue-600 rounded-full shrink-0 dark:border-blue-500">
              1
            </span>
            <span>
              <h3 className="font-medium leading-tight">Dados</h3>
              <p className="text-sm">Dados básicos</p>
            </span>
          </li>
          <li className="flex items-center text-gray-500 dark:text-gray-400 space-x-2.5 rtl:space-x-reverse">
            <span className="flex items-center justify-center w-8 h-8 border border-gray-500 rounded-full shrink-0 dark:border-gray-400">
              2
            </span>
            <span>
              <h3 className="font-medium leading-tight">Plano</h3>
              <p className="text-sm">Escolha um plano</p>
            </span>
          </li>
          <li className="flex items-center text-gray-500 dark:text-gray-400 space-x-2.5 rtl:space-x-reverse">
            <span className="flex items-center justify-center w-8 h-8 border border-gray-500 rounded-full shrink-0 dark:border-gray-400">
              3
            </span>
            <span>
              <h3 className="font-medium leading-tight">Login</h3>
              <p className="text-sm">Configurar certificado</p>
            </span>
          </li>
          <li className="flex items-center text-gray-500 dark:text-gray-400 space-x-2.5 rtl:space-x-reverse">
            <span className="flex items-center justify-center w-8 h-8 border border-gray-500 rounded-full shrink-0 dark:border-gray-400">
              4
            </span>
            <span>
              <h3 className="font-medium leading-tight">Agendamento</h3>
              <p className="text-sm">Agendar verificação de identidade</p>
            </span>
          </li>
        </ol>

        <div className="border-y border-gray-100 my-4"></div>
        <form className="my-10 w-5/6 mx-auto">
          <div>
            <label className="text-gray-600 font-bold">Nome</label>
            <Input
              placeholder="Nome completo"
              type="text"
              className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
            />
          </div>
          <div className="flex gap-4 mt-4">
            <div className="flex-1">
              <label className="text-gray-600 font-bold">CPF</label>
              <Input
                placeholder="123.456.789-10"
                type="text"
                className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
              />
            </div>
            <div className="flex-1">
              <label className="text-gray-600 font-bold">Celular (WhatsApp)</label>
              <Input
                placeholder="(99) 9 9999-9999"
                type="text"
                className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
              />
            </div>
          </div>
        </form>
        <div className="border-y border-gray-100 my-4"></div>
        <div className="flex justify-end">
          <Button
            title="Voltar"
            className="text-center w-auto block mr-4 py-1 bg-white text-primary border-primary border-2"
          />
          <Button
            title="Próximo"
            className="text-center w-auto block py-1 border-primary border-2"
            onClick={closeModal}
          />
        </div>
      </div>
    </div>
  );
};

export default ModalCadastro;
