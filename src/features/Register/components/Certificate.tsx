import { Button } from 'primereact/button';
import { Step } from '../hooks/useWizard';
import { LoadingSpinner } from '@/components/spinner';
import { useToast } from '@/shared/hooks/use-toast';
import { useEffect } from 'react';
import { useCertificate } from '../hooks/useCertificate';

export default function Certificate() {
  const { toast } = useToast();
  const { isLoading, isError, selectCertificate, isPending } = useCertificate();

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
      <div className="py-10 flex items-center flex-col justify-center min-h-72 gap-5">
        <h1 className="text-2xl font-semibold w-5/12 text-center">
          Víncular o certificado digital com a conta para autenticação
        </h1>
        <Button
          type="submit"
          label={
            isPending ? 'carregando...' : 'Acessar meu certificado digital'
          }
          disabled={isPending}
          onClick={() => selectCertificate()}
          className="primary-button h-12"
        />
      </div>
    </form>
  );
}
