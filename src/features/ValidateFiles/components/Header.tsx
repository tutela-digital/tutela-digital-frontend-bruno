export const Header: React.FC = () => (
  <div className="flex flex-col gap-4 p-4 text-center text-slate-800">
    <h1 className="text-2xl font-semibold leading-relaxed">
      Validação de Assinatura Digital
    </h1>
    <p className="text-slate-600 leading-relaxed mb-2">
      Esta ferramenta permite verificar a autenticidade de documentos exportados
      da plataforma Tutela Digital.
    </p>
    <p className="text-slate-600 leading-relaxed">
      Para realizar a validação, você precisa enviar{' '}
      <span className="font-bold">dois arquivos</span>: o documento original e o
      arquivo de assinatura digital (.sign) gerado pela plataforma.
    </p>
  </div>
);
