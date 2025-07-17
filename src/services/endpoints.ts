export const Endpoints = {
  LOGIN: '/auth',
  TAGS: '/tags',
  LISTAR_TAGS: '/tags' + '/users/{userId}',
  FILES: '/files',
  LISTAR_ARQUIVOS: '/files/users/{userId}',
  SOLICITAR_DOWNLOAD: '/files/users/{userId}' + '/downloads/{fileId}',
} as const;
