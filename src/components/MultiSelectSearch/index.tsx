import useFilesFilters from '@/features/Home/hooks/useFilesFilters';
import useGetTagsByUser from '@/features/Home/hooks/useGetTagsByUser';
import { Tag } from '@/features/Home/types';
import { useState } from 'react';
import { MultiSelect } from 'primereact/multiselect';
import { Button } from 'primereact/button';

export const MultiSelectSearch = () => {
  const { data: tags, isLoading } = useGetTagsByUser();
  const [selectedItems, setSelectedItems] = useState<Tag[]>([]);
  const { setTagIdsFilter } = useFilesFilters();

  return (
    <div className="flex gap-2 w-full max-w-2xl">
      <MultiSelect
        value={selectedItems}
        options={tags?.tags || []}
        onChange={e => setSelectedItems(e.value)}
        optionLabel="name"
        filter
        placeholder={
          isLoading ? 'Buscando tags...' : 'Buscar documentos por tags'
        }
        className="w-full"
        disabled={isLoading || !tags?.tags?.length}
      />
      <Button
        icon="pi pi-search"
        onClick={() => setTagIdsFilter(selectedItems.map(item => item.id))}
        className="secondary-button bg-white"
        aria-label="Search"
      />
    </div>
  );
};
