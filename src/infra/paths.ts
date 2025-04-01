export enum Paths {
  PREFIX = '/app',
  REGISTER = '/register',
  LOGIN = '/login',
  ADDITIONAL_USER = '/additional-user/:id',
  HOME = PREFIX + '/home',
  TMP = PREFIX + '/files',
  USER_MANAGEMENT = PREFIX + '/users',
  FILES_VALIDATION = '/files/validation',
  EXTENSION_STATUS = '/extension-status',
}
export const API_PATHS = {
  VALIDATE_FILES:
    'https://staging-files-bry-sign-api.tuteladigital.com.br/validation',
} as const;
