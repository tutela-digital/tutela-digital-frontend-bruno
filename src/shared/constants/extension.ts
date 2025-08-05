export const BROWSER_LINKS = {
  chrome:
    'https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm',
  firefox:
    'https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador',
};

export const EXTENSION_MESSAGES = {
  NOT_INSTALLED: {
    severity: 'warn',
    text: 'A extensão de assinatura digital não está instalada ou não foi detectada.',
  },
  NOT_CONNECTED: {
    severity: 'error',
    text: 'A extensão de assinatura digital está instalada, mas não está conectada. Por favor, verifique se o módulo está em execução.',
  },
  INSTALLED_AND_CONNECTED: {
    severity: 'success',
    text: 'Extensão de assinatura digital instalada e conectada com sucesso.',
  },
  EXTENSION_NOT_FOUND: {
    severity: 'error',
    text: 'Extensão não encontrada. Por favor, instale a extensão da BRy para continuar.',
  },
};