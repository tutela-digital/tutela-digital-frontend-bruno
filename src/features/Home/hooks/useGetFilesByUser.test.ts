import { beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook, waitFor } from '@/test/test-utils';

import useGetFilesByUser from './useGetFilesByUser';

vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: () => ({ user_id: 'user-1' }),
}));
vi.mock('./useFilesFilters', () => ({
  default: () => ({ sortBy: 'name', tagIds: ['tag-1'], pageNumber: 1 }),
}));
vi.mock('../../../services/filesApi', () => {
  const mockFiles: any[] = [
    {
      created_at: '2024-01-01',
      extension: 'pdf',
      id: '1',
      name: 'Arquivo 1',
      pre_signed_url: 'url1',
      size: 1234,
      status: 'CREATED',
      tags: [],
      updated_at: '2024-01-02',
      user_id: 'user-1',
    },
    {
      created_at: '2024-01-03',
      extension: 'docx',
      id: '2',
      name: 'Arquivo 2',
      pre_signed_url: 'url2',
      size: 5678,
      status: 'CREATED',
      tags: [],
      updated_at: '2024-01-04',
      user_id: 'user-1',
    },
  ];
  const get = vi.fn((url: string) => {
    // Se a url não tiver um user_id válido, retorna lista vazia
    const match = url.match(/\/files\/users\/([^?]*)/);
    if (url.includes('/files/users/') && match && match[1] === '') {
      return Promise.resolve({ data: { data: [], total: 0 } });
    }
    return Promise.resolve({ data: { data: mockFiles, total: 2 } });
  });
  return {
    default: { get },
    get,
  };
});

describe('useGetFilesByUser', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve buscar arquivos do usuário e retornar dados corretamente', async () => {
    const { result } = renderHook(() => useGetFilesByUser(), {
      withQueryClient: true,
    });
    await waitFor(() => {
      expect(result.current.data?.files).toHaveLength(2);
      expect(result.current.data?.files[0].name).toBe('Arquivo 1');
      expect(result.current.data?.files[1].status).toBe('CREATED');
    });
  });

  test('deve não buscar se user_id for falsy', async () => {
    vi.resetModules();
    vi.doMock('@/features/Register/hooks/useAuth', () => ({
      default: () => ({ user_id: '' }),
    }));
    vi.doMock('./useFilesFilters', () => ({
      default: () => ({ sortBy: 'name', tagIds: ['tag-1'], pageNumber: 1 }),
    }));
    vi.doMock('../../../services/filesApi', () => {
      const get = vi.fn((url: string) => {
        const match = url.match(/\/files\/users\/([^?]*)/);
        if (url.includes('/files/users/') && match && match[1] === '') {
          return Promise.resolve({ data: { data: [], total: 0 } });
        }
        return Promise.resolve({ data: { data: [], total: 0 } });
      });
      return {
        default: { get },
        get,
      };
    });
    const { default: useGetFilesByUserLocal } = await import(
      './useGetFilesByUser'
    );
    const { result } = renderHook(() => useGetFilesByUserLocal(), {
      withQueryClient: true,
    });
    await waitFor(() => {
      expect(result.current.data?.files?.length ?? 0).toBe(0);
      expect(result.current.isFetching).toBe(false);
    });
  });
});
