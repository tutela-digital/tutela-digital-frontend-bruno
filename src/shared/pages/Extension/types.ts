export type BrowserType = 'chrome' | 'firefox' | 'other';

export interface ExtensionStatusProps {
  /** Indica se a extensão está instalada no navegador */
  isInstalled: boolean;
  /** Indica se o módulo nativo está instalado */
  isNativeModuleInstalled: boolean;
  /** Tipo do navegador detectado */
  detectBrowser: BrowserType;
}

export interface InstallationInstructionsProps {
  /** Indica se a extensão está instalada no navegador */
  isInstalled: boolean;
  /** Tipo do navegador detectado */
  detectBrowser: BrowserType;
  /** Links para instalação da extensão nos diferentes navegadores */
  browserLinks: Record<Exclude<BrowserType, 'other'>, string>;
}
