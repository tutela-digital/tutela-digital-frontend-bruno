import { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { z } from 'zod';

import userApi from '@/services/userApi';
import { useToast } from '@/shared/hooks/use-toast';

import { personalDataSchema } from '../schemas';
import { TermsData } from '../stores/useTermsStore';

import useWizard from './useWizard';

function useRegisterPersonalData() {
  const modal = useModal();
  const { toast } = useToast();
  const { gotToNextStep, setUserId, setTemporaryLogin } = useWizard();

  const {
    mutate: registerPersonalData,
    isPending: registeringPersonalData,
    ...rest
  } = useMutation({
    mutationFn: async (
      values: z.infer<typeof personalDataSchema> & {
        accept_use_terms: TermsData[];
      }
    ) => {
      const cleanedCpfCnpj = values.cpf_cnpj.replace(/\D/g, '');
      const isCnpj = cleanedCpfCnpj.length > 11;
      const formattedDate = values.birth_date.split('/').reverse().join('-');

      const response = await userApi.post<{
        id: string;
      }>('/users/register', {
        name: values.name,
        cpf_cnpj: cleanedCpfCnpj,
        civil_state: values.civil_state,
        profession: values.profession,
        phone: values.phone.replace(/\D/g, ''),
        birth_date: formattedDate,
        email: modal.args?.email,
        cnpj: isCnpj,
        ...(isCnpj && { company_name: values.company_name?.trim() }),
        accept_use_terms: values.accept_use_terms,
      });

      setTemporaryLogin({
        birth_date: formattedDate,
        cpf_cnpj: values.cpf_cnpj,
      });

      return response.data;
    },
    onSuccess: data => {
      setUserId(data.id);
      gotToNextStep();
    },
    onError: (error: AxiosError) => {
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
    },
  });

  return {
    registeringPersonalData,
    registerPersonalData,
    ...rest,
  };
}

export default useRegisterPersonalData;
