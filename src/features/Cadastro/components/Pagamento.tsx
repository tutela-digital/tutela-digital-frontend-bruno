import Input from "../../Login/components/Input";

export default function Pagamento() {
  return (
    <form className="my-10 w-2/4 mx-auto">
      <div>
        <label className="text-gray-600 font-bold">Número do cartão</label>
        <Input
          placeholder="1234-5678-9876-5432"
          type="text"
          className="mb-0 shadow-none w-full rounded-xl mt-0"
        />
      </div>
      <div className="mt-4">
        <label className="text-gray-600 font-bold">Nome impresso no cartão</label>
        <Input
          placeholder="Ex: RODOLFO D. RAMOS"
          type="text"
          className="mb-0 shadow-none w-full rounded-xl mt-0 uppercase placeholder:normal-case"
        />
      </div>
      <div className="flex gap-4 mt-4">
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Data de validade</label>
          <Input
            placeholder="12/23"
            type="text"
            className="mb-0 shadow-none w-full rounded-xl mt-0 uppercase"
          />
        </div>
        <div className="flex-1">
          <label className="text-gray-600 font-bold">CVV</label>
          <Input
            placeholder="Ex: 999"
            type="text"
            className="mb-0 shadow-none w-full rounded-xl mt-0"
          />
        </div>
      </div>
    </form>
  )
}
