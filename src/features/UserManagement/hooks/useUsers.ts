import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useDecodedToken } from '@/features/Login/hooks/useDecodedToken';
import useBrowser from '@/features/Register/hooks/useBrowser';
import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

export interface User {
  name: string;
  cpf_cnpj: string;
  email: string;
  phone: string;
  birth_date: string;
}

const useUsers = () => {
  const { toast } = useToast();
  const { decodedToken } = useDecodedToken();
  const { browserInfo } = useBrowser();

  // Query para listar usuários
  const {
    data: users,
    isLoading: loadingUsers,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await userApi.get<User[]>(
        `/users/${decodedToken?.user_id}/additional-users`
      );
      return response.data;
    },
  });

  // Mutation para criar usuário
  const {
    mutate: createUser,
    isPending: creatingUser,
    ...rest
  } = useMutation({
    mutationFn: async (values: Omit<User, 'id'>) => {
      const response = await userApi.post<User>(
        `/users/${decodedToken?.user_id}/additional-users`,
        {
          ...values,
          accept_use_terms: [
            {
              browser: browserInfo?.browser,
              so: browserInfo?.os,
              latitude: browserInfo?.latitude,
              longitude: browserInfo?.longitude,
            },
          ],
        }
      );
      return response.data;
    },
    onSuccess: () => {
      toast({
        title: 'Usuário criado com sucesso',
        variant: 'success',
      });
      refetchUsers(); // Atualiza a lista após criar
    },
    onError: (error: AxiosError) => {
      if (error instanceof AxiosError && error.response?.status === 409) {
        toast({
          title: 'Usuário já existe',
          description: 'Um usuário com este CPF/CNPJ já existe no sistema',
          variant: 'destructive',
        });
        return;
      }

      toast({
        title: 'Erro ao criar usuário',
        description: 'Verifique os dados e tente novamente',
        variant: 'destructive',
      });
    },
  });

  return {
    users,
    loadingUsers,
    createUser,
    creatingUser,
    refetchUsers,
    ...rest,
  };
};

export default useUsers;
