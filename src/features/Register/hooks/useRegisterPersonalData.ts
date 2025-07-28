import { useModal } from '@ebay/nice-modal-react';
import { AxiosError } from 'axios';

import { useToast } from '@/shared/hooks/use-toast';

import { formatBirthDate } from '../utils/personalDataUtils';

import { useRegisterPersonalDataMutation } from './useRegisterPersonalDataMutation';
import useWizard from './useWizard';

function useRegisterPersonalData() {
  const modal = useModal();
  const { toast } = useToast();
  const { gotToNextStep, setUserId, setTemporaryLogin } = useWizard();

  const handleSuccess = (data: { id: string }) => {
    setUserId(data.id);
    gotToNextStep();
  };

  const handleError = (error: Error) => {
    if (error instanceof AxiosError && error.response?.status === 409) {
      toast({
        title: 'Usuário já cadastrado',
        description: 'Um usuário com este CPF/CNPJ já existe no sistema',
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Erro ao cadastrar dados pessoais',
      description: 'Verifique os dados e tente novamente',
      variant: 'destructive',
    });
  };

  const {
    mutate: registerPersonalDataMutation,
    isPending: registeringPersonalData,
    ...rest
  } = useRegisterPersonalDataMutation({
    email: (modal.args?.email as string) || '',
    onSuccess: handleSuccess,
    onError: handleError,
  });

  const registerPersonalData = (
    values: Parameters<typeof registerPersonalDataMutation>[0]
  ) => {
    // Configura o temporary login antes de fazer a mutation
    const formattedDate = formatBirthDate(values.birth_date);
    setTemporaryLogin({
      birth_date: formattedDate,
      cpf_cnpj: values.cpf_cnpj,
    });

    registerPersonalDataMutation(values);
  };

  return {
    registeringPersonalData,
    registerPersonalData,
    ...rest,
  };
}

export default useRegisterPersonalData;
