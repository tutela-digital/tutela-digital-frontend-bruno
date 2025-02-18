import { useMutation, useQuery } from '@tanstack/react-query';
import userApi from '@/services/userApi';
import useAuth from './useAuth';
import { useToast } from '@/shared/hooks/use-toast';
import useWizard from './useWizard';
import { showDigitalSignatureExtensionModal } from '@/features/Login/components/DigitalSignatureExtensionModal';
import { showModalSelecionarCertParaCadastro } from '../components/SelecionarCert';

export function useCertificado() {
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

  const { mutate: selecionarCertificado, isPending } = useMutation({
    mutationFn: async () => {
      const isInstalled = await (
        window as any
      ).BryWebExtension?.isExtensionInstalled();

      if (!isInstalled) {
        showDigitalSignatureExtensionModal();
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

  return {
    isLoading,
    isError,
    selecionarCertificado,
    isPending,
  };
}
