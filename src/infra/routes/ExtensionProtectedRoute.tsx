import { Navigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { Paths } from '../paths';
import { useExtensionStatus } from '@/shared/hooks/useExtensionStatus';
import { BrowserType } from '@/shared/pages/Extension/types';
import Bowser from 'bowser';

export function ExtensionProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const extensionStatus = useExtensionStatus();
  const [isLoading, setIsLoading] = useState(true);

  const browser = Bowser.getParser(window.navigator.userAgent);

  const detectBrowser = useMemo<BrowserType>(() => {
    if (browser.getBrowserName() === 'Firefox') return 'firefox';
    if (browser.getBrowserName() === 'Chrome') return 'chrome';
    return 'other';
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [browser.getBrowserName(), browser]);

  useEffect(() => {
    // Verificar se o status da extensão já foi carregado
    if (extensionStatus.isChecked) {
      setIsLoading(false);
    } else {
      // Pequeno delay para garantir que o status da extensão seja verificado
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [extensionStatus.isChecked, extensionStatus]);

  if (isLoading) {
    // Pode-se adicionar um componente de loading aqui se necessário
    return null;
  }

  const isValidBrowser =
    detectBrowser === 'chrome' || detectBrowser === 'firefox';
  const isExtensionReady =
    extensionStatus.isInstalled && extensionStatus.isNativeModuleInstalled;

  if (!isValidBrowser || !isExtensionReady) {
    return <Navigate to={Paths.EXTENSION_STATUS} replace />;
  }

  return children;
}
