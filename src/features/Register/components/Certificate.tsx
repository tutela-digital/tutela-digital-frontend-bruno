import { Button } from 'primereact/button';

import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

import { useTemporaryLogin } from '../hooks/useTemporaryLogin';
import useWizard, { Step } from '../hooks/useWizard';

import { showModalSelecionarCertParaCadastro } from './SelectCertificate';

export default function Certificate() {
  const { certificates } = useCertificates();
  const { validCertificates } = useValidCertificates(certificates);

  const userId = useWizard(state => state.userId);
  const nextStep = useWizard(state => state.gotToNextStep);
  const { data: loginData } = useTemporaryLogin();

  return (
    <form
      id={Step.CERTIFICADO}
      onSubmit={e => {
        e.preventDefault();
      }}
    >
      <div className="flex min-h-72 flex-col items-center justify-center gap-5 py-10">
        <h1 className="w-5/12 text-center text-2xl font-semibold">
          Víncular o certificado digital com a conta para autenticação
        </h1>
        <Button
          type="submit"
          label={'Acessar meu certificado digital'}
          onClick={() =>
            showModalSelecionarCertParaCadastro({
              certificates: validCertificates,
              id: userId!,
              onSuccess: () => nextStep(),
              token: loginData?.token,
            })
          }
          className="primary-button h-12"
          disabled={!loginData?.token}
        />
      </div>
    </form>
  );
}
