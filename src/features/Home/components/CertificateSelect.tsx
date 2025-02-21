import { useCallback, memo } from 'react';
import { Dropdown } from 'primereact/dropdown';

export const CertificateSelect = memo<{
  certificates: DigitalCertificate[];
  onSelectCertificate?: (certificado: DigitalCertificate) => void;
  selectedCertificate: DigitalCertificate;
}>(({ certificates, onSelectCertificate, selectedCertificate }) => {
  const handleCertificateChange = useCallback(
    (event: { value: DigitalCertificate }) => {
      onSelectCertificate?.(event.value);
    },
    [onSelectCertificate]
  );

  return (
    <div className="w-full space-y-2">
      <b className="block text-center mx-auto">
        1° Passo - Selecione um certificado para realizar a assinatura digital
        do seu arquivo
      </b>

      <Dropdown
        id="certificate-select"
        value={selectedCertificate}
        onChange={handleCertificateChange}
        options={certificates}
        optionLabel="label"
        placeholder="Escolha um certificado"
        className="w-full"
      />
    </div>
  );
});

export interface DigitalCertificate {
  authorityKeyIdentifier: string; // Identificador da chave da autoridade
  birthDate: string; // Data de nascimento (se aplicável)
  certId: string; // ID do certificado
  certificateData: string; // Dados codificados do certificado (Base64)
  certificateType: string; // Tipo do certificado
  cnpj: string; // CNPJ associado (se aplicável)
  cpf: string; // CPF associado (se aplicável)
  email: string; // Email associado (se aplicável)
  expirationDate: string; // Data de expiração do certificado
  icpBrasil: boolean; // Indica se o certificado segue os padrões ICP-Brasil
  issueDate: string; // Data de emissão do certificado
  issuer: string; // Emissor do certificado
  keyLength: number; // Tamanho da chave em bits
  name: string; // Nome do proprietário do certificado
  rg: string; // RG associado (se aplicável)
  serialNumber: string; // Número de série do certificado
  subject: SubjectAttribute[]; // Atributos do proprietário do certificado
  subjectKeyIdentifier: string; // Identificador da chave do sujeito
  trusted: boolean; // Indica se o certificado é confiável
  validity: string; // Status de validade do certificado
  label: string; // Rótulo do certificado
}

interface SubjectAttribute {
  type: string; // Tipo de atributo (ex.: "Common Name")
  value: string; // Valor do atributo
}
