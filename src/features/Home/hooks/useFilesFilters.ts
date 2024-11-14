import { create } from 'zustand';

interface FilesFiltersState {
  sortBy: string | undefined;
  tagIds: string[];
  setSortByFilter: (sortBy: string | undefined) => void;
  setTagIdsFilter: (tagIds: string[]) => void;
}

const useFilesFilters = create<FilesFiltersState>(set => ({
  sortBy: undefined,
  tagIds: [],

  setSortByFilter: sortBy => set({ sortBy }),
  setTagIdsFilter: tagIds => set({ tagIds }),
}));

export default useFilesFilters;
