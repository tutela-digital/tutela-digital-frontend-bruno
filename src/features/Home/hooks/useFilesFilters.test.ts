import { act } from 'react-dom/test-utils';

import { beforeEach, describe, expect, test } from 'vitest';

import useFilesFilters from './useFilesFilters';

// Limpa o estado do zustand entre os testes
beforeEach(() => {
  const { setSortByFilter, setTagIdsFilter, setPageNumberFilter } =
    useFilesFilters.getState();
  setSortByFilter('id');
  setTagIdsFilter([]);
  setPageNumberFilter(1);
});

describe('useFilesFilters', () => {
  test('deve retornar os valores iniciais corretos', () => {
    const state = useFilesFilters.getState();
    expect(state.sortBy).toBe('id');
    expect(state.tagIds).toEqual([]);
    expect(state.pageNumber).toBe(1);
  });

  test('deve atualizar sortBy corretamente', () => {
    act(() => {
      useFilesFilters.getState().setSortByFilter('name');
    });
    expect(useFilesFilters.getState().sortBy).toBe('name');
  });

  test('deve atualizar tagIds corretamente', () => {
    act(() => {
      useFilesFilters.getState().setTagIdsFilter(['1', '2']);
    });
    expect(useFilesFilters.getState().tagIds).toEqual(['1', '2']);
  });

  test('deve atualizar pageNumber corretamente', () => {
    act(() => {
      useFilesFilters.getState().setPageNumberFilter(3);
    });
    expect(useFilesFilters.getState().pageNumber).toBe(3);
  });

  test('deve permitir resetar todos os filtros', () => {
    act(() => {
      useFilesFilters.getState().setSortByFilter('name');
      useFilesFilters.getState().setTagIdsFilter(['a']);
      useFilesFilters.getState().setPageNumberFilter(2);
    });
    expect(useFilesFilters.getState().sortBy).toBe('name');
    expect(useFilesFilters.getState().tagIds).toEqual(['a']);
    expect(useFilesFilters.getState().pageNumber).toBe(2);
    // Reset
    act(() => {
      useFilesFilters.getState().setSortByFilter('id');
      useFilesFilters.getState().setTagIdsFilter([]);
      useFilesFilters.getState().setPageNumberFilter(1);
    });
    expect(useFilesFilters.getState().sortBy).toBe('id');
    expect(useFilesFilters.getState().tagIds).toEqual([]);
    expect(useFilesFilters.getState().pageNumber).toBe(1);
  });
});
