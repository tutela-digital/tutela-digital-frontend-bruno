import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';
import { useDecodedToken } from './useDecodedToken';
import { useToast } from '@/shared/hooks/use-toast';

interface User {
  birth_date: string;
  certificatePem: string;
  cpf_cnpj: string;
  email: string;
  id: string;
  name: string;
  phone: string;
  role: string;
}

function useGetUser() {
  const { decodedToken } = useDecodedToken();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async () => {
      try {
        const res = await userApi.get<{ user: User }>(
          `/users/${decodedToken?.user_id}`,
          {}
        );
        return res.data.user; // Return user directly
      } catch (error) {
        toast({
          title: 'Erro ao obter dados usuário',
          description: 'Tente novamente mais tarde',
          variant: 'destructive',
        });
        throw error; // Throw error to trigger onError
      }
    },
    onError: () => {
      toast({
        title: 'Erro ao obter dados usuário',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });
}

export default useGetUser;
