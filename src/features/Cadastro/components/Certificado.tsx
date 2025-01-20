import { useMutation, useQuery } from '@tanstack/react-query';
import Button from '../../Login/components/Button';
import useWizard, { Step } from '../hooks/useWizard';
import userApi from '@/services/userApi';
import useAuth from '../hooks/useAuth';
import { LoadingSpinner } from '@/components/spinner';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';
import { showModalInstalarExtensao } from '@/features/Login/components/InstalarExtensaoModal';
import { showModalSelecionarCertParaCadastro } from './SelecionarCert';

export default function Certificado() {
  const userId = useWizard(state => state.userId);
  const loginTemporario = useWizard(state => state.loginTemporario);
  const setToken = useAuth(state => state.setToken);
  const nextStep = useWizard(state => state.gotToNextStep);

  const { toast } = useToast();
  const { isLoading, data, isError } = useQuery({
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
    mutationFn: async () => {
      const isInstalled = await (
        window as any
      ).BryWebExtension?.isExtensionInstalled();

      if (!isInstalled) {
        showModalInstalarExtensao();
        throw new Error('Extensão não instalada');
      }

      const certs = await (window as any).BryWebExtension?.listCertificates();
      const formattedCertificates = certs.map((cert: any) => ({
        ...cert,
        label: cert.name,
      }));

      return formattedCertificates.filter((cert: any) => cert.label.length > 0);
    },
    onSuccess: res => {
      showModalSelecionarCertParaCadastro({
        certificates: res,
        id: userId!,
        onSuccess: () => nextStep(),
        token: data?.token,
      });
    },
    onError: () => {
      toast({
        title: 'Erro ao carregar certificado',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    },
  });

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao carregar certificado',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center">
        <LoadingSpinner size="large" color="accent" />
      </div>
    );

  return (
    <form
      id={Step.CERTIFICADO}
      onSubmit={e => {
        e.preventDefault();
      }}
    >
      <div className="my-10 flex items-center flex-col justify-center min-h-72">
        <h1 className="text-2xl font-semibold w-5/12 text-center">
          Víncular o certificado digital com a conta para autenticação
        </h1>
        <Button
          type="submit"
          disabled={isPending}
          onClick={() => mutate()}
          className="mt-5 mb-0 w-auto"
          title={
            isPending ? 'carregando...' : 'Acessar meu certificado digital'
          }
        />
      </div>
    </form>
  );
}
