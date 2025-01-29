export type FileStatus =
  | 'CREATED'
  | 'WAITING_UPLOAD'
  | 'UPLOADED'
  | 'ENCRYPTED'
  | 'STORED'
  | 'SENDING_TO_BLOCKCHAIN'
  | 'PROCESSED';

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
