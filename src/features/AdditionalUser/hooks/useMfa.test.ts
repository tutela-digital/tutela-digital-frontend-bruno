import React, { ReactNode } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { useMfa } from './useMfa';

// Mocks
vi.mock('@ebay/nice-modal-react');
vi.mock('./useSendCodeWithoutToken');
vi.mock('./useValidateMFACode');

const mockHide = vi.fn();
vi.mock('@ebay/nice-modal-react', () => ({
  useModal: () => ({ hide: mockHide }),
}));

const mockSendCode = vi.fn();
vi.mock('./useSendCodeWithoutToken', () => ({
  __esModule: true,
  default: () => ({ mutate: mockSendCode }),
}));

const mockValidateMFACode = vi.fn();
const mockIsPending = vi.fn(() => false);
vi.mock('./useValidateMFACode', () => ({
  __esModule: true,
  default: (_userId: string, setError?: (error: string) => void, onSuccess?: () => void) => ({
    mutate: (code: string) => {
      mockValidateMFACode(code);
      // Simular erro para testar o callback setError
      if (code === 'ERROR') {
        setError?.('Código de confirmação inválido');
      }
      // Simular sucesso para testar o callback onSuccess
      if (code === 'SUCCESS') {
        onSuccess?.();
      }
    },
    isPending: mockIsPending(),
  }),
}));

// Test wrapper
const Wrapper = ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return React.createElement(
    QueryClientProvider,
    { client: queryClient },
    children
  );
};

describe('useMfa', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    console.error = vi.fn(); // Mock console.error para testes de erro
  });

  test('deve decodificar base64 corretamente', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: 'user-123',
        phone_mask: '(11) 9****-1234',
      })
    );

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    expect(result.current.phone_mask).toBe('(11) 9****-1234');
  });

  test('deve enviar código SMS automaticamente quando user_id é fornecido', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: 'user-456',
        phone_mask: '(21) 9****-5678',
      })
    );

    renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    expect(mockSendCode).toHaveBeenCalledWith({
      sendType: 'SMS',
      id: 'user-456',
    });
  });

  test('deve lidar com base64 inválido graciosamente', () => {
    const invalidBase64 = 'invalid-base64-string';

    const { result } = renderHook(() => useMfa(invalidBase64), {
      wrapper: Wrapper,
    });

    expect(result.current.phone_mask).toBe('');
    expect(console.error).toHaveBeenCalled();
  });

  test('deve lidar com base64 vazio', () => {
    const { result } = renderHook(() => useMfa(''), {
      wrapper: Wrapper,
    });

    expect(result.current.phone_mask).toBe('');
    expect(console.error).toHaveBeenCalledWith('Base64 string is required');
  });

  test('deve inicializar form com valores padrão', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: 'user-123',
        phone_mask: '(11) 9****-1234',
      })
    );

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    expect(result.current.form.getValues('code')).toBe('');
    expect(result.current.isPending).toBe(false);
  });

  test('deve validar código no submit', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: 'user-789',
        phone_mask: '(31) 9****-9012',
      })
    );

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    const testCode = '123456';

    act(() => {
      result.current.onSubmit({ code: testCode });
    });

    expect(mockValidateMFACode).toHaveBeenCalledWith(testCode);
  });

  test('deve retornar modal do useModal', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: 'user-123',
        phone_mask: '(11) 9****-1234',
      })
    );

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    expect(result.current.modal).toEqual({ hide: mockHide });
  });

  test('deve limpar espaços em branco do base64', () => {
    const base64WithSpaces =
      '  ' +
      btoa(
        JSON.stringify({
          user_id: 'user-clean',
          phone_mask: '(41) 9****-3456',
        })
      ) +
      '  ';

    const { result } = renderHook(() => useMfa(base64WithSpaces), {
      wrapper: Wrapper,
    });

    expect(result.current.phone_mask).toBe('(41) 9****-3456');
    expect(mockSendCode).toHaveBeenCalledWith({
      sendType: 'SMS',
      id: 'user-clean',
    });
  });

  test('não deve enviar código se user_id for vazio', () => {
    const base64Data = btoa(
      JSON.stringify({
        user_id: '',
        phone_mask: '(51) 9****-7890',
      })
    );

    renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    expect(mockSendCode).not.toHaveBeenCalled();
  });

  test('deve chamar form.setError quando há erro de validação', () => {
    const base64Data = btoa(JSON.stringify({
      user_id: 'user-123',
      phone_mask: '(11) 9****-1234',
    }));

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    const setErrorSpy = vi.spyOn(result.current.form, 'setError');

    act(() => {
      result.current.onSubmit({ code: 'ERROR' });
    });

    expect(setErrorSpy).toHaveBeenCalledWith('code', {
      type: 'manual',
      message: 'Código de confirmação inválido',
    });
  });

  test('deve chamar modal.hide quando há sucesso na validação', () => {
    const base64Data = btoa(JSON.stringify({
      user_id: 'user-123',
      phone_mask: '(11) 9****-1234',
    }));

    const { result } = renderHook(() => useMfa(base64Data), {
      wrapper: Wrapper,
    });

    act(() => {
      result.current.onSubmit({ code: 'SUCCESS' });
    });

    expect(mockHide).toHaveBeenCalled();
  });
});
