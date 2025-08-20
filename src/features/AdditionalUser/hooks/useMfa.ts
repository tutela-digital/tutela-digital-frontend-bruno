import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';

import { useModal } from '@ebay/nice-modal-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import useSendCodeWithoutToken from './useSendCodeWithoutToken';
import useValidateMFACode from './useValidateMFACode';

interface DecodedBase64 {
  user_id: string;
  phone_mask: string;
}

const formSchema = z.object({
  code: z
    .string()
    .length(6, 'O código deve ter 6 dígitos')
    .regex(/^\d+$/, 'Digite apenas números'),
});

export function useMfa(base64: string) {
  const modal = useModal();

  const decodedBase64 = useMemo(() => {
    if (!base64) {
      console.error('Base64 string is required');
      return { user_id: '', phone_mask: '' };
    }
    try {
      const sanitizedBase64 = base64.trim().replace(/\s/g, '');
      return JSON.parse(atob(sanitizedBase64)) as DecodedBase64;
    } catch (error) {
      console.error('Error decoding base64:', error);
      return { user_id: '', phone_mask: '' };
    }
  }, [base64]);

  const { mutate: sendCode } = useSendCodeWithoutToken();

  useEffect(() => {
    if (decodedBase64.user_id) {
      sendCode({ sendType: 'SMS', id: decodedBase64.user_id });
    }
  }, [decodedBase64.user_id, sendCode]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
    mode: 'onSubmit',
  });

  const { mutate: validateMFACode, isPending } = useValidateMFACode(
    decodedBase64.user_id,
    (error: string) => {
      form.setError('code', {
        type: 'manual',
        message: error,
      });
    },
    () => {
      modal.hide();
    }
  );

  function onSubmit(values: z.infer<typeof formSchema>) {
    validateMFACode(values.code);
  }

  return {
    form,
    onSubmit,
    isPending,
    phone_mask: decodedBase64.phone_mask,
    modal,
  };
}
