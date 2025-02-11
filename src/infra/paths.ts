export enum Paths {
  PREFFIX = '/app',
  CADASTRO = '/cadastrar-se',
  LOGIN = '/login',
  HOME = PREFFIX + '/home',
  TMP = PREFFIX + '/arquivos',
  FILES_VALIDATION = '/files/validation',
  USER_MANAGEMENT = '/user-management',
}

export const API_PATHS = {
  VALIDATE_FILES:
    'https://staging-files-bry-sign-api.tuteladigital.com.br/validation',
} as const;
