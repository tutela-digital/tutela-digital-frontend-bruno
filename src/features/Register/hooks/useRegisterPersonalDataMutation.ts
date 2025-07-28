import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';

import userApi from '@/services/userApi';

import { personalDataSchema } from '../schemas';
import { TermsData } from '../stores/useTermsStore';
import { transformPersonalDataForAPI } from '../utils/personalDataUtils';

interface UseRegisterPersonalDataMutationOptions {
  email: string;
  onSuccess?: (data: { id: string }) => void;
  onError?: (error: Error) => void;
}

export function useRegisterPersonalDataMutation({
  email,
  onSuccess,
  onError,
}: UseRegisterPersonalDataMutationOptions) {
  return useMutation({
    mutationFn: async (
      values: z.infer<typeof personalDataSchema> & {
        accept_use_terms: TermsData[];
      }
    ) => {
      const transformedData = transformPersonalDataForAPI(values, email);

      const response = await userApi.post<{
        id: string;
      }>('/users/register', transformedData);

      return response.data;
    },
    onSuccess,
    onError,
  });
}
