import axios from 'axios';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { renderHook } from '@/test/test-utils';

import useUploadToPreSignedUrl from './useUploadToPreSignedUrl';

// Mocks
vi.mock('axios', () => ({
  default: {
    put: vi.fn(),
  },
}));
vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: (selector: any) =>
    selector({ user_id: 'mock-user', token: 'mock-token' }),
}));

describe('useUploadToPreSignedUrl', () => {
  const file = new File(['dummy content'], 'file.txt', { type: 'text/plain' });
  const preSignedUrl = 'https://example.com/upload';
  const fileId = 'file-123';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve fazer upload com headers corretos', async () => {
    const mockPut = axios.put as unknown as ReturnType<typeof vi.fn>;
    mockPut.mockResolvedValueOnce({ data: 'ok' });
    const { result } = renderHook(() => useUploadToPreSignedUrl(), {
      withQueryClient: true,
    });
    await result.current.mutateAsync({ file, preSignedUrl, fileId });
    expect(axios.put).toHaveBeenCalledWith(
      preSignedUrl,
      file,
      expect.objectContaining({
        headers: expect.objectContaining({
          'Content-Type': file.type,
          'x-amz-meta-fileid': fileId,
          'x-amz-meta-userid': 'mock-user',
          'x-amz-meta-fileprocess': 'ENCRYPT_FILE',
          Authorization: 'Bearer mock-token',
        }),
      })
    );
  });

  test('deve propagar erro do axios', async () => {
    const mockPut = axios.put as unknown as ReturnType<typeof vi.fn>;
    mockPut.mockRejectedValueOnce(new Error('upload error'));
    const { result } = renderHook(() => useUploadToPreSignedUrl(), {
      withQueryClient: true,
    });
    await expect(
      result.current.mutateAsync({ file, preSignedUrl, fileId })
    ).rejects.toThrow('upload error');
  });
});
