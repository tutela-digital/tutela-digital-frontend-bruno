import { useState } from 'react';

import { Button } from 'primereact/button';
import { MultiSelect } from 'primereact/multiselect';

import useFilesFilters from '@/features/Home/hooks/useFilesFilters';
import useGetTagsByUser from '@/features/Home/hooks/useGetTagsByUser';
import { Tag } from '@/features/Home/types';

export const MultiSelectSearch = () => {
  const { data: tags, isLoading } = useGetTagsByUser();
  const [selectedItems, setSelectedItems] = useState<Tag[]>([]);
  const { setTagIdsFilter } = useFilesFilters();

  return (
    <div className="flex justify-around w-full max-w-2xl">
      <MultiSelect
        value={selectedItems}
        options={tags?.tags || []}
        onChange={e => setSelectedItems(e.value)}
        optionLabel="name"
        filter
        placeholder={
          isLoading
            ? 'Buscando categorias...'
            : 'Buscar documentos por categorias'
        }
        className="w-4/5"
        disabled={isLoading || !tags?.tags?.length}
      />
      <Button
        label="Buscar"
        onClick={() => setTagIdsFilter(selectedItems.map(item => item.id))}
        className="secondary-button bg-white"
        aria-label="Buscar categorias"
      />
    </div>
  );
};
