import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';

// Definição do tipo para o status da extensão
interface ExtensionStatus {
  isInstalled: boolean;
  isNativeModuleInstalled: boolean;
  isChecked: boolean;
}

export function useExtensionStatus() {
  const [status, setStatus] = useState<ExtensionStatus>({
    isInstalled: false,
    isNativeModuleInstalled: false,
    isChecked: false,
  });

  // Usando useMutation para verificar o status da extensão
  const { mutate: checkExtensionStatus } = useMutation({
    mutationFn: async (): Promise<ExtensionStatus> => {
      if (!window.BryWebExtension) {
        return {
          isInstalled: false,
          isNativeModuleInstalled: false,
          isChecked: true,
        };
      }

      try {
        const isInstalled = await window.BryWebExtension.isExtensionInstalled();
        const isNativeModuleInstalled =
          await window.BryWebExtension.isNativeModuleInstalled();

        return {
          isInstalled: isInstalled ?? false,
          isNativeModuleInstalled: isNativeModuleInstalled ?? false,
          isChecked: true,
        };
      } catch (error) {
        console.error('Erro ao verificar status da extensão:', error);
        return {
          isInstalled: false,
          isNativeModuleInstalled: false,
          isChecked: true,
        };
      }
    },
    onSuccess: data => {
      setStatus(data);
    },
    onError: error => {
      console.error('Erro ao verificar status da extensão:', error);
      setStatus({
        isInstalled: false,
        isNativeModuleInstalled: false,
        isChecked: true,
      });
    },
  });

  // Executa a verificação do status quando o componente é montado
  useEffect(() => {
    checkExtensionStatus();
  }, [checkExtensionStatus]);

  // Retorna o mesmo formato de dados para manter compatibilidade
  return status;
}
