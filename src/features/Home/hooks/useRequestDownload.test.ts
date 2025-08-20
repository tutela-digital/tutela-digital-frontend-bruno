import { beforeEach, describe, expect, test, vi } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import useRequestDownload from './useRequestDownload';

vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: (selector: any) => selector({ user_id: 'user-1' }),
}));
vi.mock('@/services/endpoints', () => ({
  Endpoints: { SOLICITAR_DOWNLOAD: '/files/users/{userId}/downloads/{fileId}' },
}));

vi.mock('../../../services/filesApi', () => {
  const mockPost = vi.fn();
  return {
    default: { post: mockPost },
    post: mockPost,
    __mockPost: mockPost,
  };
});
vi.mock('@/shared/hooks/use-toast', () => {
  const mockToast = vi.fn();
  return {
    useToast: () => ({ toast: mockToast }),
    __mockToast: mockToast,
  };
});

describe('useRequestDownload', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve requisitar download e retornar dados corretamente', async () => {
    const response = { data: { message: 'ok' } };
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockResolvedValueOnce(response);
    const { result } = renderHook(() => useRequestDownload(), {
      withQueryClient: true,
    });
    await act(async () => {
      const { mutateAsync } = result.current;
      const data = await mutateAsync('file-123');
      expect(filesApi.__mockPost).toHaveBeenCalledWith(
        '/files/users/user-1/downloads/file-123'
      );
      expect(data).toEqual(response.data);
    });
  });

  test('deve exibir toast de sucesso ao solicitar download', async () => {
    const response = { data: { message: 'ok' } };
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockResolvedValueOnce(response);
    const { result } = renderHook(() => useRequestDownload(), {
      withQueryClient: true,
    });
    await act(async () => {
      const { mutateAsync } = result.current;
      await mutateAsync('file-123');
      const { useToast } = await import('@/shared/hooks/use-toast');
      const { toast: mockToast } = useToast();
      expect(mockToast).toHaveBeenCalledWith(
        expect.objectContaining({
          title: expect.stringMatching(/sucesso/i),
          description: expect.stringMatching(/email/i),
          variant: 'success',
        })
      );
    });
  });

  test('deve propagar erro da API', async () => {
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockRejectedValueOnce(new Error('Erro API'));
    const { result } = renderHook(() => useRequestDownload(), {
      withQueryClient: true,
    });
    await act(async () => {
      const { mutateAsync } = result.current;
      await expect(mutateAsync('file-123')).rejects.toThrow('Erro API');
    });
  });
});
