export enum Endpoints {
  LOGIN = '/auth',
  TAGS = '/tags',
  LISTAR_TAGS = TAGS + '/users/{userId}',
  FILES = '/files',
  LISTAR_ARQUIVOS = '/files/users/{userId}',
  SOLICITAR_DOWNLOAD = LISTAR_ARQUIVOS + '/downloads/{fileId}',
}
