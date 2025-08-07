import { Dispatch, SetStateAction, useState } from 'react';

import { Button } from 'primereact/button';
import { Chip } from 'primereact/chip';
import { InputText } from 'primereact/inputtext';
import { ProgressSpinner } from 'primereact/progressspinner';

import useAuth from '@/features/Register/hooks/useAuth';

import useCreateTag from '../hooks/useCreateTag';

export interface Tag {
  id: string;
  name: string;
  color: string;
  user_id: string;
}

interface TagProps {
  tags: Tag[];
  selectedTags: string[];
  isLoading: boolean;
  setSelectedTags: Dispatch<SetStateAction<string[]>>;
}

// Hook customizado para encapsular lógica de tags
function useTagManager(
  tags: Tag[],
  selectedTags: string[],
  setSelectedTags: Dispatch<SetStateAction<string[]>>,
  isLoading: boolean
) {
  const [newTag, setNewTag] = useState('');
  const user_id = useAuth(state => state.user_id) as string;
  const { mutate: createTag, isPending } = useCreateTag(afterCreate);

  function afterCreate(data: Tag) {
    setSelectedTags([...selectedTags, data.id]);
  }

  const isLoadingTags = isLoading || isPending;

  const handleAddTag = async () => {
    if (newTag.trim()) {
      createTag({
        name: newTag.trim(),
        color: 'green',
        user_id,
      });
      setNewTag('');
    }
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTags(prevSelected =>
      prevSelected.includes(tag)
        ? prevSelected.filter(t => t !== tag)
        : [...prevSelected, tag]
    );
  };

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(newTag.toLowerCase())
  );

  return {
    newTag,
    setNewTag,
    isLoadingTags,
    handleAddTag,
    handleSelectTag,
    filteredTags,
  };
}

const Tag: React.FC<TagProps> = ({
  tags,
  selectedTags,
  setSelectedTags,
  isLoading = false,
}) => {
  const {
    newTag,
    setNewTag,
    isLoadingTags,
    handleAddTag,
    handleSelectTag,
    filteredTags,
  } = useTagManager(tags, selectedTags, setSelectedTags, isLoading);

  return (
    <div className="mt-1 w-full">
      <div className="mx-auto block text-center">
        {tags.length === 0 ? (
          <b>
            2° Passo - É necessário cadastrar e selecionar ao menos uma
            categoria para enviar o arquivo.
          </b>
        ) : (
          <b>
            2° Passo - É necessário selecionar ao menos uma categoria para
            enviar o arquivo.
          </b>
        )}
      </div>
      <h2 className="text-md mt-4 mb-4 font-bold">Categorias*</h2>

      <div className="mb-4 flex items-center gap-2">
        <InputText
          placeholder="Digite uma nova categoria OU busque por uma categoria"
          className="flex-grow"
          value={newTag}
          onChange={e => setNewTag(e.target.value)}
          disabled={isLoadingTags}
        />
        <Button
          icon="pi pi-plus"
          label="Adicionar Categoria"
          onClick={handleAddTag}
          disabled={isLoadingTags}
          className="primary-button"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {isLoadingTags ? (
          <div className="flex w-full justify-center">
            <ProgressSpinner style={{ width: '50px', height: '50px' }} />
          </div>
        ) : (
          filteredTags?.map(tag => (
            <Chip
              key={tag.id}
              label={tag.name}
              className={`cursor-pointer ${
                selectedTags.includes(tag.id)
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
              onClick={() => handleSelectTag(tag.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Tag;
