// @ts-expect-error: mocks só existem em ambiente de teste
import { __mockInvalidateQueries } from '@tanstack/react-query';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { Endpoints } from '@/services/endpoints';
// Importação dos mocks criados nos factories
// @ts-expect-error: mocks só existem em ambiente de teste
import { __mockPost } from '@/services/filesApi';
// @ts-expect-error: mocks só existem em ambiente de teste
import { __mockToast } from '@/shared/hooks/use-toast';
import { act, renderHook } from '@/test/test-utils';

import useCreateTag from '../hooks/useCreateTag';

// Vitest hoisting: mocks e variáveis precisam ser criadas dentro do factory
vi.mock('@/features/Register/hooks/useAuth', () => ({
  default: () => 'mock-user-id',
}));
vi.mock('@tanstack/react-query', async () => {
  const mod = await import('@tanstack/react-query');
  const mockInvalidateQueries = vi.fn();
  return {
    ...mod,
    useQueryClient: () => ({ invalidateQueries: mockInvalidateQueries }),
    useMutation: mod.useMutation,
    __mockInvalidateQueries: mockInvalidateQueries,
  };
});
vi.mock('@/shared/hooks/use-toast', () => {
  const mockToast = vi.fn();
  return { useToast: () => ({ toast: mockToast }), __mockToast: mockToast };
});
vi.mock('@/services/filesApi', () => {
  const mockPost = vi.fn();
  return { default: { post: mockPost }, __mockPost: mockPost };
});

describe('useCreateTag', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('deve criar uma tag e chamar afterCreate, toast e invalidar queries', async () => {
    const tagData = { name: 'Tag 1', color: '#fff', user_id: 'mock-user-id' };
    const responseData = { id: '1', ...tagData };
    __mockPost.mockResolvedValueOnce({ data: responseData });
    const afterCreate = vi.fn();

    const { result } = renderHook(() => useCreateTag(afterCreate), {
      withQueryClient: true,
    });

    await act(async () => {
      await result.current.mutateAsync(tagData);
    });

    expect(__mockPost).toHaveBeenCalledWith(Endpoints.TAGS, tagData);
    expect(__mockInvalidateQueries).toHaveBeenCalledWith({
      queryKey: ['tagsByUser', 'mock-user-id'],
    });
    expect(__mockToast).toHaveBeenCalledWith({
      title: 'Categoria criada com sucesso',
      variant: 'success',
    });
    expect(afterCreate).toHaveBeenCalledWith(responseData);
  });

  test('deve propagar erro da mutation', async () => {
    const tagData = { name: 'Tag 2', color: '#000', user_id: 'mock-user-id' };
    const afterCreate = vi.fn();
    const error = new Error('Erro ao criar');
    __mockPost.mockRejectedValueOnce(error);
    const { result } = renderHook(() => useCreateTag(afterCreate), {
      withQueryClient: true,
    });
    let thrown;
    await act(async () => {
      try {
        await result.current.mutateAsync(tagData);
      } catch (e) {
        thrown = e;
      }
    });
    expect(thrown).toBe(error);
    expect(afterCreate).not.toHaveBeenCalled();
    expect(__mockToast).not.toHaveBeenCalled();
    expect(__mockInvalidateQueries).not.toHaveBeenCalled();
  });
});
