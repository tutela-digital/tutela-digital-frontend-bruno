import { Navigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { Paths } from '../paths';
import { useExtensionStatus } from '@/shared/hooks/useExtensionStatus';

type BrowserType = 'chrome' | 'firefox' | 'other';

export function ExtensionProtectedRoute({
  children,
}: {
  children: JSX.Element;
}) {
  const extensionStatus = useExtensionStatus();
  const [isLoading, setIsLoading] = useState(true);

  const detectBrowser = useMemo<BrowserType>(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes('firefox')) return 'firefox';
    if (userAgent.includes('chrome') && !userAgent.includes('edg'))
      return 'chrome';
    return 'other';
  }, []);

  useEffect(() => {
    // Pequeno delay para garantir que o status da extensão seja verificado
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [extensionStatus]);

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
