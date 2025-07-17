import { useQuery } from '@tanstack/react-query';
import { Button } from 'primereact/button';

import userApi from '@/services/userApi';
import { useCertificates } from '@/shared/hooks/useCertificates';
import { useValidCertificates } from '@/shared/hooks/useValidCertificates';

import useAuth from '../hooks/useAuth';
import useWizard, { Step } from '../hooks/useWizard';

import { showModalSelecionarCertParaCadastro } from './SelectCertificate';

export default function Certificate() {
  const { certificates } = useCertificates();
  const { validCertificates } = useValidCertificates(certificates);

  const userId = useWizard(state => state.userId);
  const temporaryLogin = useWizard(state => state.temporaryLogin);
  const setToken = useAuth(state => state.setToken);
  const nextStep = useWizard(state => state.gotToNextStep);

  const { data } = useQuery({
    queryKey: ['jwt-from-the-temporary-login', userId],
    queryFn: async () => {
      const response = await userApi.post<{
        token: string;
      }>('/users/temporary-login', temporaryLogin);

      setToken(response.data.token);
      return response.data;
    },
  });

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
          label={'Acessar meu certificado digital'}
          onClick={() =>
            showModalSelecionarCertParaCadastro({
              certificates: validCertificates,
              id: userId!,
              onSuccess: () => nextStep(),
              token: data?.token,
            })
          }
          className="primary-button h-12"
        />
      </div>
    </form>
  );
}
