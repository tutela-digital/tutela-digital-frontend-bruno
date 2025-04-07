export interface Certificate {
  authorityKeyIdentifier: string;
  birthDate: string;
  certId: string;
  certificateData: string;
  certificateType: string;
  cnpj: string;
  cpf: string;
  email: string;
  expirationDate: string;
  icpBrasil: boolean;
  issueDate: string;
  issuer: string;
  keyLength: number;
  name: string;
  rg: string;
  serialNumber: string;
  subject: Subject[];
  subjectKeyIdentifier: string;
  trusted: boolean;
  validity: string;
}
export interface Subject {
  type: string;
}
