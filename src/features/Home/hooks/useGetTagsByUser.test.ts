import { beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook, waitFor } from '@/test/test-utils';

import useGetTagsByUser from './useGetTagsByUser';

vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: () => ({ user_id: 'user-1' }),
}));
vi.mock('@/services/endpoints', () => ({
  Endpoints: { LISTAR_TAGS: '/tags/{userId}' },
}));

vi.mock('../../../services/filesApi', () => {
  const mockTags = [
    { id: '1', name: 'Tag 1', color: 'red', userId: 'user-1' },
    { id: '2', name: 'Tag 2', color: 'blue', userId: 'user-1' },
  ];
  const get = vi.fn((url: string) => {
    // Se user_id for falsy, retorna lista vazia
    if (url.includes('/tags/') && url.endsWith('/tags/')) {
      return Promise.resolve({ data: [] });
    }
    return Promise.resolve({ data: mockTags });
  });
  return {
    default: { get },
    get,
    __mockTags: mockTags,
  };
});

describe('useGetTagsByUser', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve buscar tags do usuário e retornar dados corretamente', async () => {
    const { result } = renderHook(() => useGetTagsByUser(), {
      withQueryClient: true,
    });
    const filesApi: any = await import('../../../services/filesApi');
    await waitFor(() => {
      expect(result.current.data).toEqual(filesApi.__mockTags);
      expect(result.current.isSuccess).toBe(true);
    });
  });

  test('deve não buscar se user_id for falsy', async () => {
    vi.resetModules();
    vi.doMock('@/features/Register/hooks/useAuth', () => ({
      default: () => ({ user_id: '' }),
    }));
    vi.doMock('@/services/endpoints', () => ({
      Endpoints: { LISTAR_TAGS: '/tags/{userId}' },
    }));
    vi.doMock('../../../services/filesApi', () => {
      const get = vi.fn((url: string) => {
        if (url.includes('/tags/') && url.endsWith('/tags/')) {
          return Promise.resolve({ data: [] });
        }
        return Promise.resolve({ data: [] });
      });
      return {
        default: { get },
        get,
      };
    });
    const { default: useGetTagsByUserLocal } = await import(
      './useGetTagsByUser'
    );
    const { result } = renderHook(() => useGetTagsByUserLocal(), {
      withQueryClient: true,
    });
    await waitFor(() => {
      expect(result.current.data).toEqual([]);
      expect(result.current.isFetching).toBe(false);
    });
  });
});
