import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { formSchema, useModalMFA } from './useModalMFA';

// Mocks
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('./useDecodedToken', () => ({
  useDecodedToken: () => ({ decodedToken: null, setDecodedToken: vi.fn() }),
}));
vi.mock('@/shared/hooks/useLogout', () => ({ useLogout: () => vi.fn() }));
vi.mock('@/features/Register/hooks/useSendCode', () => ({
  default: () => ({ mutate: vi.fn(), isPending: false }),
}));
vi.mock('@/features/Register/hooks/useValidateMFACode', () => ({
  default: (_token: string, _onError: unknown, _onSuccess: unknown) => ({
    mutate: vi.fn(),
    isPending: false,
  }),
}));
vi.mock('@/infra/paths', () => ({ Paths: { HOME: '/home' } }));
vi.mock('@/shared/hooks/use-toast', () => ({ toast: vi.fn() }));

const token = 'fake-token';

describe('useModalMFA', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve inicializar o formulário com valor padrão', () => {
    const { result } = renderHook(() => useModalMFA(token));
    expect(result.current.form.getValues('code')).toBe('');
  });

  test('deve validar código corretamente (schema)', () => {
    expect(() => formSchema.parse({ code: '123456' })).not.toThrow();
    expect(() => formSchema.parse({ code: '12345' })).toThrow();
    expect(() => formSchema.parse({ code: 'abcdef' })).toThrow();
  });

  test('deve expor funções e estados esperados', () => {
    const { result } = renderHook(() => useModalMFA(token));
    expect(result.current).toHaveProperty('decodedToken');
    expect(result.current).toHaveProperty('form');
    expect(result.current).toHaveProperty('isSendingCode');
    expect(result.current).toHaveProperty('isPending');
    expect(result.current).toHaveProperty('sendCode');
    expect(result.current).toHaveProperty('handleSubmit');
  });

  test('deve chamar validateMFACode ao submeter o formulário', async () => {
    const validateMFACode = vi.fn();
    const mod = await import('@/features/Register/hooks/useValidateMFACode');
    const spy = vi.spyOn(mod, 'default').mockImplementation(() => ({
      mutate: validateMFACode,
      isPending: false,
      // Mínimo necessário para o hook funcionar
      data: undefined,
      error: null,
      variables: undefined,
      isError: false,
      // isSuccess já definido acima, remover duplicidade
      reset: vi.fn(),
      status: 'idle',
      failureCount: 0,
      isIdle: true,
      isLoading: false,
      isPaused: false,
      isFetched: false,
      isFetching: false,
      isRefetching: false,
      isSuccess: false,
      isStale: false,
      mutateAsync: vi.fn(),
      context: undefined,
      failureReason: null,
      onSettled: undefined,
      onError: undefined,
      onSuccess: undefined,
      submittedAt: 0,
      // status já definido acima, remover duplicidade
    }));
    const { result } = renderHook(() => useModalMFA(token));
    act(() => {
      result.current.handleSubmit({ code: '123456' });
    });
    expect(validateMFACode).toHaveBeenCalledWith('123456');
    spy.mockRestore();
  });
});
