import { FaPlus } from 'react-icons/fa';
import { Dispatch, SetStateAction, useState } from 'react';
import useCreateTag from '../../features/Home/hooks/useCreateTag';
import { Skeleton } from '@/components/ui/skeleton';
import useAuth from '@/features/Cadastro/hooks/useAuth';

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

const Tag: React.FC<TagProps> = ({
  tags,
  selectedTags,
  setSelectedTags,
  isLoading = false,
}) => {
  const [newTag, setNewTag] = useState('');
  const { mutate: createTag, isPending } = useCreateTag(afterCreate);

  function afterCreate(data: Tag) {
    setSelectedTags([...selectedTags, data.id]);
  }

  const user_id = useAuth(state => state.user_id) as string;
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
  return (
    <div className="w-full mt-1">
      <div className="block text-center mx-auto">
        {tags.length === 0 ? (
          <b>
            2° Passo - É necessário cadastrar e selecionar ao menos uma tag para
            enviar o arquivo.
          </b>
        ) : (
          <b>
            2° Passo - É necessário selecionar ao menos uma tag para enviar o
            arquivo.
          </b>
        )}
      </div>
      <h2 className="text-md mt-4 font-bold mb-4">TAGS*</h2>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Digite uma nova tag OU busque por uma tag"
          className="flex-grow px-4 py-2 border border-gray-300 rounded-md"
          value={newTag}
          onChange={e => setNewTag(e.target.value)}
          disabled={isLoadingTags}
        />
        <button
          className="bg-primary text-white p-2 rounded-md"
          onClick={handleAddTag}
          disabled={isLoadingTags}
        >
          <div className="flex items-center gap-2">
            <FaPlus />
            <span>Adicionar tag</span>
          </div>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {isLoadingTags
          ? Array.from({ length: 8 }).map((_, index) => (
              <Skeleton
                key={index}
                className="w-20 h-8 rounded-sm bg-gray-300"
              />
            ))
          : filteredTags?.map(tag => (
              <div
                key={tag.id}
                className={`px-2 py-2 rounded-sm cursor-pointer ${
                  selectedTags.includes(tag.id)
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
                onClick={() => handleSelectTag(tag.id)}
              >
                {tag.name}
              </div>
            ))}
      </div>
    </div>
  );
};

export default Tag;
