export type FileStatus =
  | 'CREATED'
  | 'WAITING_UPLOAD'
  | 'UPLOADED'
  | 'ENCRYPTING_FILE'
  | 'ENCRYPTED'
  | 'SENDING_TO_IPFS'
  | 'STORED'
  | 'SENDING_TO_BLOCKCHAIN'
  | 'SENT_TO_BLOCKCHAIN'
  | 'ERROR_UPLOADING_FILE'
  | 'ERROR_ENCRYPTING_FILE'
  | 'ERROR_SENDING_FILE_TO_IPFS'
  | 'ERROR_SENDING_FILE_TO_BLOCKCHAIN'
  | 'PROCESSED'
  | 'GENERATING_REPORT'
  | 'REPORT_GENERATED';

export type ProcessingStatus = Exclude<FileStatus, 'PROCESSED'>;

export interface Tag {
  id: string;
  name: string;
  color: string;
  user_id: string;
}

export interface FileResponse {
  id: string;
  name: string;
  size: number;
  status: FileStatus;
  created_at: string;
  updated_at: string;
  extension: string;
  pre_signed_url: string;
  user_id: string;
  tags: Tag[];
}
