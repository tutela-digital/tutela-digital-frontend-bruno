import { Message } from 'primereact/message';

interface ValidationResponseProps {
  response: {
    valid: boolean;
  };
}

export const ValidationResponse: React.FC<ValidationResponseProps> = ({
  response,
}) => (
  <Message
    severity={response.valid ? 'success' : 'error'}
    text={
      response.valid
        ? 'Documento Válido: A assinatura digital deste documento é válida.'
        : 'Documento Inválido: A assinatura digital deste documento é inválida.'
    }
  />
);
