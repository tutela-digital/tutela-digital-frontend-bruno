import { FileStatus, ProcessingStatus } from '../types';

const PROCESSING_STATUSES: ProcessingStatus[] = [
  'CREATED',
  'WAITING_UPLOAD',
  'UPLOADED',
  'ENCRYPTED',
  'STORED',
  'SENDING_TO_BLOCKCHAIN',
];

export const getStatusText = (status: FileStatus): string => {
  if (PROCESSING_STATUSES.includes(status as ProcessingStatus)) {
    return 'Processando arquivo';
  }
  return 'Arquivo processado';
};

export const formatFileSize = (sizeInBytes: number): string => {
  const sizeInKB = sizeInBytes / 1000;
  if (sizeInKB > 1000) {
    return `${(sizeInKB / 1000).toFixed(2)} MB`;
  }
  return `${sizeInKB.toFixed(2)} KB`;
};
