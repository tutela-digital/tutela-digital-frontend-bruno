import { FileStatus } from '../types';

export const getStatusText = (status: FileStatus): string => {
  switch (status) {
    case 'CREATED':
      return 'Arquivo criado';
    case 'WAITING_UPLOAD':
      return 'Aguardando upload';
    case 'UPLOADED':
      return 'Upload efetuado';
    case 'ENCRYPTING_FILE':
      return 'Encriptando arquivo';
    case 'ENCRYPTED':
      return 'Arquivo encriptado';
    case 'SENDING_TO_IPFS':
      return 'Enviando arquivo para IPFS';
    case 'STORED':
      return 'Arquivo enviado para IPFS';
    case 'SENDING_TO_BLOCKCHAIN':
      return 'Enviando CID para blockchain';
    case 'SENT_TO_BLOCKCHAIN':
      return 'Arquivo processado';
    case 'ERROR_UPLOADING_FILE':
      return 'Erro ao fazer upload do arquivo';
    case 'ERROR_ENCRYPTING_FILE':
      return 'Erro ao encriptar arquivo';
    case 'ERROR_SENDING_FILE_TO_IPFS':
      return 'Erro ao enviar arquivo para IPFS';
    case 'ERROR_SENDING_FILE_TO_BLOCKCHAIN':
      return 'Erro ao enviar CID para blockchain';
    case 'GENERATING_REPORT':
      return 'Gerando relatório';
    case 'REPORT_GENERATED':
      return 'Relatório gerado';
    default:
      return 'Status desconhecido';
  }
};

export const formatFileSize = (sizeInBytes: number): string => {
  const sizeInKB = sizeInBytes / 1000;
  if (sizeInKB > 1000) {
    return `${(sizeInKB / 1000).toFixed(2)} MB`;
  }
  return `${sizeInKB.toFixed(2)} KB`;
};
