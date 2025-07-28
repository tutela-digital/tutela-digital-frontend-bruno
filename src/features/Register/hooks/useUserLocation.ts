import { useQuery } from '@tanstack/react-query';

export interface UserLocation {
  latitude: number;
  longitude: number;
}

function getGeolocation(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalização não é suportada por este navegador'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => resolve(position),
      error => {
        let errorMessage = 'Erro desconhecido ao obter localização';

        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Permissão de localização negada pelo usuário';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Informações de localização não disponíveis';
            break;
          case error.TIMEOUT:
            errorMessage = 'Tempo limite excedido ao obter localização';
            break;
        }

        reject(new Error(errorMessage));
      },
      {
        timeout: 10000, // 10 segundos
        enableHighAccuracy: false, // Performance melhor
        maximumAge: 300000, // 5 minutos - cache
      }
    );
  });
}

export function useUserLocation() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['userLocation'],
    queryFn: async (): Promise<UserLocation> => {
      const position = await getGeolocation();

      return {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };
    },
    staleTime: 5 * 60 * 1000, // 5 minutos - localização pode mudar
    retry: 1, // Apenas 1 tentativa - se o usuário negar, não insistir
    retryDelay: 2000, // 2 segundos
  });

  return {
    userLocation: data,
    isLoading,
    isError,
    error,
  };
}
