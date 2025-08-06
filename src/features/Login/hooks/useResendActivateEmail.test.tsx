import { beforeEach, describe, expect, test, vi } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import { useResendActivateEmail } from './useResendActivateEmail';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  var __mockPost: any;
}

const mockToast = vi.fn();
vi.mock('@/features/Register/hooks/useAuth', () => ({
  __esModule: true,
  default: vi.fn(fn =>
    fn({
      user_id: 'user-123',
      token: 'token-abc',
      setToken: vi.fn(),
      logout: vi.fn(),
    })
  ),
}));
vi.mock('@/services/userApi', () => {
  globalThis.__mockPost = vi.fn();
  return {
    __esModule: true,
    default: { post: (...args: unknown[]) => globalThis.__mockPost(...args) },
  };
});
vi.mock('@/shared/hooks/use-toast', () => ({
  useToast: () => ({ toast: mockToast }),
}));

describe('useResendActivateEmail', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    globalThis.__mockPost.mockReset();
    mockToast.mockReset();
  });

  test('deve chamar userApi.post com userId e token corretos', async () => {
    globalThis.__mockPost.mockResolvedValueOnce({ data: { success: true } });
    const { result } = renderHook(() => useResendActivateEmail(), {
      withQueryClient: true,
    });
    await act(async () => {
      result.current.resendActivateEmail();
    });
    expect(globalThis.__mockPost).toHaveBeenCalledWith(
      '/users/user-123/activate/resend',
      {},
      { headers: { Authorization: 'Bearer token-abc' } }
    );
  });

  test('deve mostrar toast de sucesso e chamar onSuccess', async () => {
    globalThis.__mockPost.mockResolvedValueOnce({ data: { ok: true } });
    const onSuccess = vi.fn();
    const { result } = renderHook(() => useResendActivateEmail({ onSuccess }), {
      withQueryClient: true,
    });
    await act(async () => {
      result.current.resendActivateEmail();
    });
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/email enviado/i),
        variant: 'success',
      })
    );
    expect(onSuccess).toHaveBeenCalled();
  });

  test('deve mostrar toast de erro e chamar onError', async () => {
    globalThis.__mockPost.mockRejectedValueOnce(new Error('fail'));
    const onError = vi.fn();
    const { result } = renderHook(() => useResendActivateEmail({ onError }), {
      withQueryClient: true,
    });
    await act(async () => {
      try {
        await result.current.resendActivateEmail();
      } catch (_) {
        // erro esperado, já tratado pelo onError/toast
      }
    });
    expect(mockToast).toHaveBeenCalledWith(
      expect.objectContaining({
        title: expect.stringMatching(/erro ao enviar email/i),
        variant: 'destructive',
      })
    );
    expect(onError).toHaveBeenCalled();
  });

  test('deve lançar erro se userId não for encontrado', async () => {
    // Remock useAuth para retornar user_id undefined
    const useAuth = (await import('@/features/Register/hooks/useAuth')).default;
    vi.mocked(useAuth).mockImplementation(fn =>
      fn({
        user_id: undefined,
        token: 'token-abc',
        setToken: vi.fn(),
        logout: vi.fn(),
      })
    );
    const { result } = renderHook(() => useResendActivateEmail(), {
      withQueryClient: true,
    });
    let error: any;
    await act(async () => {
      try {
        await result.current.resendActivateEmail();
      } catch (e) {
        error = e;
      }
    });
    expect(error).toBeInstanceOf(Error);
    expect(error?.message).toMatch(/ID do usuário não encontrado/i);
  });
});
