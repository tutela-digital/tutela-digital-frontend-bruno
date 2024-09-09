import Button from "../../Login/components/Button";

export default function Certificado() {
  return (
    <div className="my-10 flex items-center flex-col justify-center min-h-72">
      <h1 className="text-2xl font-semibold">Processo de leitura do certificado digital</h1>
      <Button
        className="mt-5"
        title="Clique para vincular seu certificado à sua conta"
      />
    </div>
  )
}
