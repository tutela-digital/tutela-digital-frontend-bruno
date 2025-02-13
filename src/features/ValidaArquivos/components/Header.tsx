export const Header: React.FC = () => (
  <div className="flex flex-col gap-3 p-4 text-center text-primary">
    <h1 className="text-3xl font-semibold">Validação de Assinatura Digital</h1>
    <p className="text-gray-600 mb-2">
      Esta ferramenta permite verificar a autenticidade de documentos exportados
      da plataforma Tutela Digital.
    </p>
    <p className="text-gray-600">
      Para realizar a validação, você precisa enviar <b>dois arquivos</b>: o
      documento original e o arquivo de assinatura digital (.sign) gerado pela
      plataforma.
    </p>
  </div>
);
