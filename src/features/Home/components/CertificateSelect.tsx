import React, { useCallback } from 'react';

export const CertificateSelect = React.memo<{
  certificates: DigitalCertificate[];
  onSelectCertificate?: (certificado: DigitalCertificate) => void;
  selectedCertificate: DigitalCertificate;
}>(({ certificates, onSelectCertificate, selectedCertificate }) => {
  const handleCertificateChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const certificateId = event.target.value;
      onSelectCertificate?.(
        certificates.find(
          (cert: DigitalCertificate) => cert.certId === certificateId
        ) as DigitalCertificate
      );
    },
    [certificates, onSelectCertificate]
  );
  return (
    <div className="w-full space-y-2">
      <b className="block text-center mx-auto">
        1° Passo - Selecione um certificado para realizar a assinatura digital
        do seu arquivo
      </b>

      <select
        id="certificate-select"
        value={selectedCertificate?.certId || ''}
        onChange={handleCertificateChange}
        className="
            block 
            w-full 
            px-3 
            py-2 
            border 
            border-gray-300 
            rounded-md 
            shadow-sm 
            focus:outline-none 
            focus:ring-indigo-500 
            focus:border-indigo-500 
            sm:text-sm
          "
      >
        <option value="" disabled>
          Escolha um certificado
        </option>
        {certificates.map((cert, index) => (
          <option key={index} value={cert.certId}>
            {cert.label}
          </option>
        ))}
      </select>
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
