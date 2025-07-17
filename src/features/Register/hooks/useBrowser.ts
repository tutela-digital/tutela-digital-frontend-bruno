import { useQuery } from '@tanstack/react-query';

import { useToast } from '@/shared/hooks/use-toast';

function useBrowser() {
  const { toast } = useToast();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['browserInfo'],
    queryFn: async () => {
      try {
        const browser = navigator.userAgent;
        const os = navigator.platform;

        // Obter IP do usuário usando serviço externo
        let ip: string | null = null;
        try {
          const ipResponse = await fetch('https://checkip.amazonaws.com/');
          const ipText = await ipResponse.text();
          // O serviço retorna apenas o IP como texto, precisamos remover espaços em branco e quebras de linha
          ip = ipText.trim();
        } catch (ipError) {
          toast({
            title: 'Erro ao obter IP',
            description: 'Não foi possível obter seu endereço IP',
            variant: 'destructive',
          });
          console.error('Error getting IP address:', ipError);
        }

        const getPosition = (): Promise<GeolocationPosition> => {
          return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
          });
        };

        let latitude: number | null = null;
        let longitude: number | null = null;

        try {
          const position = await getPosition();
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
        } catch (geoError) {
          toast({
            title: 'Erro de Localização',
            description:
              'Não foi possível obter sua localização. Verifique se você permitiu o acesso.',
            variant: 'destructive',
          });
          console.error('Error getting geolocation:', geoError);
        }

        return { browser, os, latitude, longitude, ip };
      } catch (error) {
        toast({
          title: 'Erro ao obter informações',
          description: 'Não foi possível obter as informações do navegador',
          variant: 'destructive',
        });
        throw error; // Permite que o React Query gerencie o estado de erro
      }
    },
  });

  return {
    browserInfo: data,
    isLoading,
    isError,
  };
}

export default useBrowser;
