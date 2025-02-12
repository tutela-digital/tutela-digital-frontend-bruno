import Button from '../../Login/components/Button';
import { Step } from '../hooks/useWizard';
import { LoadingSpinner } from '@/components/spinner';
import { useToast } from '@/shared/hooks/use-toast';
import { useEffect } from 'react';
import { useCertificado } from '../hooks/useCertificado';

export default function Certificado() {
  const { toast } = useToast();
  const { isLoading, isError, selecionarCertificado, isPending } =
    useCertificado();

  useEffect(() => {
    if (isError) {
      toast({
        title: 'Erro ao carregar certificado',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
    }
  }, [isError, toast]);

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
          onClick={() => selecionarCertificado()}
          className="mt-5 mb-0 w-auto"
          title={
            isPending ? 'carregando...' : 'Acessar meu certificado digital'
          }
        />
      </div>
    </form>
  );
}
