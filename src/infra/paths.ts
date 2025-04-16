export enum Paths {
  PREFIX = '/app',
  REGISTER = '/register',
  LOGIN = '/login',
  ADDITIONAL_USER = REGISTER + '/user/additional/:id',
  HOME = PREFIX + '/home',
  TMP = PREFIX + '/files',
  USER_MANAGEMENT = PREFIX + '/users',
  FILES_VALIDATION = '/files/validation',
  EXTENSION_STATUS = '/extension-status',
}
