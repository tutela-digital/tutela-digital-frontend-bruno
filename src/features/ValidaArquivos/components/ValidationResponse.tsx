interface ValidationResponseProps {
  response: {
    valid: boolean;
  };
}

export const ValidationResponse: React.FC<ValidationResponseProps> = ({
  response,
}) => (
  <div className="mt-8">
    <h3 className="font-semibold mb-4">Resposta da Validação:</h3>
    <div
      className={`p-4 rounded-lg ${
        response.valid ? 'bg-green-50' : 'bg-red-50'
      }`}
    >
      <div className="mb-2">
        <span className="font-medium">Status: </span>
        <span className={response.valid ? 'text-green-600' : 'text-red-600'}>
          {response.valid ? 'Documento Válido' : 'Documento Inválido'}
        </span>
      </div>
      <div className="mb-4">
        <span>
          {response.valid
            ? 'A assinatura digital deste documento é válida.'
            : 'A assinatura digital deste documento é inválida ou foi alterada.'}
        </span>
      </div>
    </div>
  </div>
);
