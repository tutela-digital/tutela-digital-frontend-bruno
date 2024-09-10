import Button from "../../Login/components/Button";

export default function Certificado() {
  return (
    <div className="my-10 flex items-center flex-col justify-center min-h-72">
      <h1 className="text-2xl font-semibold w-5/12 text-center">Víncular o certificado digital com a conta para autenticação</h1>
      <Button
        className="mt-5 mb-0 w-auto"
        title="Acessar meu certificado digital"
      />

      <div className="border-b-2 border-primary w-24 my-5" />
      <Button
        title="Não possuo um certificado digital"
        className="text-center w-auto block mx-auto mt-0 py-1 bg-white text-primary border-primary border-2"
      />
    </div>
  )
}
