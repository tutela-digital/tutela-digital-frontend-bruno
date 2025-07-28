import { useEffect } from 'react';

import { useToast } from '@/shared/hooks/use-toast';

import { useBrowserInfo } from './useBrowserInfo';
import { useUserIP } from './useUserIP';
import { useUserLocation } from './useUserLocation';

export interface CompleteBrowserInfo {
  browser: string;
  os: string;
  latitude: number | null;
  longitude: number | null;
  ip: string | null;
}

function useBrowser() {
  const { toast } = useToast();

  const {
    browserInfo,
    isLoading: isBrowserLoading,
    isError: isBrowserError,
  } = useBrowserInfo();

  const {
    userIP,
    isLoading: isIPLoading,
    isError: isIPError,
    error: ipError,
  } = useUserIP();

  const {
    userLocation,
    isLoading: isLocationLoading,
    isError: isLocationError,
    error: locationError,
  } = useUserLocation();

  // Tratamento de erros com toast
  useEffect(() => {
    if (isIPError && ipError) {
      toast({
        title: 'Erro ao obter IP',
        description: 'Não foi possível obter seu endereço IP',
        variant: 'destructive',
      });
      console.error('Error getting IP address:', ipError);
    }
  }, [isIPError, ipError, toast]);

  useEffect(() => {
    if (isLocationError && locationError) {
      toast({
        title: 'Erro de Localização',
        description:
          'Não foi possível obter sua localização. Verifique se você permitiu o acesso.',
        variant: 'destructive',
      });
      console.error('Error getting geolocation:', locationError);
    }
  }, [isLocationError, locationError, toast]);

  // Combinar os dados em um formato compatível com a interface original
  const combinedData: CompleteBrowserInfo | undefined = browserInfo
    ? {
        browser: browserInfo.userAgent,
        os: browserInfo.platform,
        latitude: userLocation?.latitude ?? null,
        longitude: userLocation?.longitude ?? null,
        ip: userIP?.ip ?? null,
      }
    : undefined;

  // Loading se qualquer um dos hooks críticos ainda estiver carregando
  // Localização não é crítica, então não bloqueia o loading
  const isLoading = isBrowserLoading || isIPLoading;

  // Error se algum hook crítico falhar
  // IP e localização são opcionais, então não geram erro geral
  const isError = isBrowserError;

  return {
    browserInfo: combinedData,
    isLoading,
    isError,
    // Informações detalhadas para debugging
    details: {
      browser: {
        data: browserInfo,
        loading: isBrowserLoading,
        error: isBrowserError,
      },
      ip: { data: userIP, loading: isIPLoading, error: isIPError },
      location: {
        data: userLocation,
        loading: isLocationLoading,
        error: isLocationError,
      },
    },
  };
}

export default useBrowser;
