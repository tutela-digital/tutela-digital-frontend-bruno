export enum Paths {
  PREFIX = '/app',
  REGISTER = '/register',
  LOGIN = '/login',
  HOME = PREFIX + '/home',
  TMP = PREFIX + '/files',
  USER_MANAGEMENT = PREFIX + '/users',
  FILES_VALIDATION = '/files/validation',
}
export const API_PATHS = {
  VALIDATE_FILES:
    'https://staging-files-bry-sign-api.tuteladigital.com.br/validation',
} as const;
