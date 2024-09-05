import Button from "../../Login/components/Button";

export default function Plano() {
  return (
    <div className="my-10 flex w-5/6 mx-auto gap-6">
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano anual</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          className="w-auto rounded-lg mx-auto uppercase bg-white text-primary border-primary border-2"
        />
      </div>
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano semestral</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          className="w-auto rounded-lg mx-auto uppercase bg-white text-primary border-primary border-2"
        />
      </div>
      <div className="rounded-2xl shadow-xl border-2 p-4 flex-1">
        <h1 className="text-2xl font-bold">Plano trimestral</h1>
        <h1 className="text-2xl text-gray-500 font-bold">R$ 250,00</h1>

        <p className="text-lg mt-5">Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

        <div className="border-y border-gray-100 my-4"></div>

        <Button
          title="Selecionar plano"
          className="w-auto rounded-lg mx-auto uppercase bg-white text-primary border-primary border-2"
        />
      </div>
    </div>
  )
}
