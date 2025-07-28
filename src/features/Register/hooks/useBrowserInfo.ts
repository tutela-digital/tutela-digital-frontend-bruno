import { useQuery } from '@tanstack/react-query';

export interface BrowserInfo {
  userAgent: string;
  platform: string;
}

export function useBrowserInfo() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['browserInfo'],
    queryFn: async (): Promise<BrowserInfo> => {
      return {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
      };
    },
    staleTime: 5 * 60 * 1000, // 5 minutos - informações do navegador não mudam
    retry: false, // Não precisa retry para informações locais
  });

  return {
    browserInfo: data,
    isLoading,
    isError,
    error,
  };
}
