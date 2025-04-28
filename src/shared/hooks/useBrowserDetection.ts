import Bowser from 'bowser';

export interface BrowserInfo {
  name: string;
  isSupported: boolean;
}

export const useBrowserDetection = (): BrowserInfo => {
  const browser = Bowser.getParser(window.navigator.userAgent);
  const browserName = browser.getBrowserName().toLowerCase();

  return {
    name: browserName,
    isSupported: browserName === 'chrome' || browserName === 'firefox',
  };
};
