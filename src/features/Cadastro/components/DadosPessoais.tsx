import Input from '../../Login/components/Input'

export default function DadosPessoais() {
  return (
    <form className="my-10 w-5/6 mx-auto">
      <div className="flex gap-4 mb-4">

      <div  className="flex-1">
        <label className="text-gray-600 font-bold">Nome</label>
        <Input
          placeholder="Nome completo"
          type="text"
          className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
        />
      </div>
      <div className="flex-1">
          <label className="text-gray-600 font-bold">CPF</label>
          <Input
            placeholder="123.456.789-10"
            mask="999.999.999-99"
            type="text"
            className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
          />
        </div>
      </div>

      <div className="flex gap-4 mt-4">
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Data nascimento</label>
          <Input
            placeholder="DD/MM/AAAA"
            mask="99/99/9999"
            type="text"
            className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
          />
        </div>
        <div className="flex-1">
          <label className="text-gray-600 font-bold">Celular (WhatsApp)</label>
          <Input
            mask="(99) 9 9999-9999"
            placeholder="(99) 9 9999-9999"
            type="text"
            className="mb-0 lowercase shadow-none w-full rounded-xl mt-0"
          />
        </div>
      </div>
    </form>
  )
}
