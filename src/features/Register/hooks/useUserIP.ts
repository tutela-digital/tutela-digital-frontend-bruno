import { useQuery } from '@tanstack/react-query';

export interface UserIP {
  ip: string;
}

export function useUserIP() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['userIP'],
    queryFn: async (): Promise<UserIP> => {
      const response = await fetch('https://checkip.amazonaws.com/');

      if (!response.ok) {
        throw new Error('Falha ao obter IP do usuário');
      }

      const ipText = await response.text();
      const ip = ipText.trim();

      if (!ip) {
        throw new Error('IP inválido recebido');
      }

      return { ip };
    },
    staleTime: 10 * 60 * 1000, // 10 minutos - IP não muda frequentemente
    retry: 2, // Apenas 2 tentativas para serviços externos
    retryDelay: 1000, // 1 segundo entre tentativas
  });

  return {
    userIP: data,
    isLoading,
    isError,
    error,
  };
}
