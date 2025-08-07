import { beforeEach, describe, expect, test, vi } from 'vitest';

import { act, renderHook } from '@/test/test-utils';

import useGetPreSignedUrl from './useGetPreSignedUrl';

vi.mock('@/features/Register/hooks/useBrowser', () => {
  const mockBrowserInfo = {
    ip: '1.2.3.4',
    browser: 'Chrome',
    os: 'Windows',
    latitude: '10',
    longitude: '20',
  };
  return { default: () => ({ browserInfo: mockBrowserInfo }) };
});
vi.mock('../../../services/filesApi', () => {
  const mockPost = vi.fn();
  return {
    default: { post: mockPost },
    post: mockPost,
    __mockPost: mockPost,
  };
});
vi.mock('@/services/endpoints', () => ({
  Endpoints: { FILES: '/files' },
}));

describe('useGetPreSignedUrl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve requisitar pre-signed url com dados do arquivo e browser', async () => {
    const response = {
      data: {
        created_at: '2024-01-01',
        extension: 'pdf',
        id: '1',
        name: 'Arquivo.pdf',
        pre_signed_url: 'https://url',
        size: 1234,
        status: 'CREATED',
        tags: [],
        updated_at: '2024-01-01',
        user_id: 'user-1',
      },
    };
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockResolvedValueOnce(response);
    const { result } = renderHook(() => useGetPreSignedUrl(), {
      withQueryClient: true,
    });
    await act(async () => {
      const fileProps = {
        name: 'Arquivo.pdf',
        size: 1234,
        extension: 'pdf',
        user_id: 'user-1',
        tag_ids: ['tag-1'],
      };
      const { mutateAsync } = result.current;
      const data = await mutateAsync(fileProps);
      expect(filesApi.__mockPost).toHaveBeenCalledWith(
        '/files',
        expect.objectContaining({
          name: 'Arquivo.pdf',
          size: 1234,
          extension: 'pdf',
          user_id: 'user-1',
          tag_ids: ['tag-1'],
          additional_information: expect.objectContaining({
            ip: '1.2.3.4',
            browser: 'Chrome',
            so: 'Windows',
            latitude: '10',
            longitude: '20',
          }),
        })
      );
      expect(data).toEqual(response.data);
    });
  });

  test('deve priorizar additional_information explícito', async () => {
    const response = {
      data: {
        created_at: '2024-01-01',
        extension: 'pdf',
        id: '1',
        name: 'Arquivo.pdf',
        pre_signed_url: 'https://url',
        size: 1234,
        status: 'CREATED',
        tags: [],
        updated_at: '2024-01-01',
        user_id: 'user-1',
      },
    };
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockResolvedValueOnce(response);
    const { result } = renderHook(() => useGetPreSignedUrl(), {
      withQueryClient: true,
    });
    await act(async () => {
      const fileProps = {
        name: 'Arquivo.pdf',
        size: 1234,
        extension: 'pdf',
        user_id: 'user-1',
        tag_ids: ['tag-1'],
        additional_information: {
          ip: '8.8.8.8',
          browser: 'Firefox',
          so: 'Linux',
          latitude: '99',
          longitude: '88',
        },
      };
      const { mutateAsync } = result.current;
      const data = await mutateAsync(fileProps);
      expect(filesApi.__mockPost).toHaveBeenCalledWith(
        '/files',
        expect.objectContaining({
          additional_information: expect.objectContaining({
            ip: '8.8.8.8',
            browser: 'Firefox',
            so: 'Linux',
            latitude: '99',
            longitude: '88',
          }),
        })
      );
      expect(data).toEqual(response.data);
    });
  });

  test('deve propagar erro da API', async () => {
    const filesApi: any = await import('../../../services/filesApi');
    filesApi.__mockPost.mockRejectedValueOnce(new Error('Erro API'));
    const { result } = renderHook(() => useGetPreSignedUrl(), {
      withQueryClient: true,
    });
    await act(async () => {
      const fileProps = {
        name: 'Arquivo.pdf',
        size: 1234,
        extension: 'pdf',
        user_id: 'user-1',
        tag_ids: ['tag-1'],
      };
      const { mutateAsync } = result.current;
      await expect(mutateAsync(fileProps)).rejects.toThrow('Erro API');
    });
  });
});
