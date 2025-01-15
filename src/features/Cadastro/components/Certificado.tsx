import { useMutation, useQuery } from '@tanstack/react-query';
import Button from '../../Login/components/Button';
import userCertApi from '@/services/userCertApi';
import useWizard from '../hooks/useWizard';
import userApi from '@/services/userApi';
import useAuth from '../hooks/useAuth';
import { LoadingSpinner } from '@/components/spinner';

export default function Certificado() {
  const userId = useWizard(state => state.userId);
  const loginTemporario = useWizard(state => state.loginTemporario);
  const setToken = useAuth(state => state.setToken);

  const { isLoading, data } = useQuery({
    queryKey: ['jwt-from-the-temporary-login', userId],
    queryFn: async () => {
      const response = await userApi.post<{
        token: string;
      }>('/users/temporary-login', loginTemporario);

      setToken(response.data.token);
      return response.data;
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (token?: string) => {
      return userCertApi.post('', null, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          'user-id': userId,
        },
      });
    },
  });

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <LoadingSpinner size="large" color="accent" />
      </div>
    );

  return (
    <div className="my-10 flex items-center flex-col justify-center min-h-72">
      <h1 className="text-2xl font-semibold w-5/12 text-center">
        Víncular o certificado digital com a conta para autenticação
      </h1>
      <Button
        disabled={isPending}
        onClick={() => mutate(data?.token)}
        className="mt-5 mb-0 w-auto"
        title={isPending ? 'carregando...' : 'Acessar meu certificado digital'}
      />
    </div>
  );
}
