export enum Paths {
  PREFIX = '/app',
  REGISTER = '/register',
  LOGIN = '/login',
  HOME = PREFIX + '/home',
  TMP = PREFIX + '/files',
  FILES_VALIDATION = '/files/validation',
  USER_MANAGEMENT = '/user/management',
}
export const API_PATHS = {
  VALIDATE_FILES:
    'https://staging-files-bry-sign-api.tuteladigital.com.br/validation',
} as const;
