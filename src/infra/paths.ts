export const Paths = {
  PREFIX: '/app',
  REGISTER: '/register',
  LOGIN: '/login',
  ADDITIONAL_USER: '/register' + '/user/additional/:id',
  HOME: '/app' + '/home',
  TMP: '/app' + '/files',
  USER_MANAGEMENT: '/app' + '/users',
  FILES_VALIDATION: '/files/validation',
  EXTENSION_STATUS: '/extension-status',
} as const;
