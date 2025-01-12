import userApi from '@/services/userApi';
import { useMutation } from '@tanstack/react-query';

function useSendCode(token: string) {
  return useMutation({
    mutationFn: async (sendType: 'SMS' | 'EMAIL' | 'BOTH') => {
      const { data } = await userApi.post(
        '/users/secret-code',
        { sendType },
        {
          params: { sendType },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return data;
    },
  });
}

export default useSendCode;
