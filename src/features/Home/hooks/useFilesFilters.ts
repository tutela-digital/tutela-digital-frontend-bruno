import { create } from 'zustand';

interface FilesFiltersState {
  sortBy: string | undefined;
  tagIds: string[];
  pageNumber: number;
  setSortByFilter: (sortBy: string | undefined) => void;
  setTagIdsFilter: (tagIds: string[]) => void;
  setPageNumberFilter: (pageNumber: number) => void;
}

const useFilesFilters = create<FilesFiltersState>(set => ({
  sortBy: undefined,
  tagIds: [],
  pageNumber: 1,

  setSortByFilter: sortBy => set({ sortBy }),
  setTagIdsFilter: tagIds => set({ tagIds }),
  setPageNumberFilter: pageNumber => set({ pageNumber }),
}));

export default useFilesFilters;
