import { useState, useEffect } from 'react';

export function useExtensionStatus() {
  const [status, setStatus] = useState({
    isInstalled: false,
    isNativeModuleInstalled: false,
  });

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const isInstalled =
          await window.BryWebExtension?.isExtensionInstalled();
        const isNativeModuleInstalled =
          await window.BryWebExtension?.isNativeModuleInstalled();
        setStatus({
          isInstalled: isInstalled ?? false,
          isNativeModuleInstalled: isNativeModuleInstalled ?? false,
        });
      } catch (error) {
        console.error('Erro ao verificar status da extensão:', error);
      }
    };

    checkStatus();
  }, []);

  return status;
}
