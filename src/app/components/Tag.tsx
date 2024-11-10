import { FaPlus } from "react-icons/fa";
import { Dispatch, SetStateAction, useState } from "react";

interface TagProps {
  tags: string[];
  selectedTags: string[];
  onAddTag: (tag: string) => void;
  isLoading: boolean;
  setSelectedTags:  Dispatch<SetStateAction<string[]>>;
}

const Tag: React.FC<TagProps> = ({ tags, selectedTags, onAddTag, setSelectedTags, isLoading = false }) => {
  const [newTag, setNewTag] = useState("");

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag)) {
      onAddTag(newTag.trim());
      setNewTag("");
    }
  };
  const handleSelectTag = (tag: string) => {
    setSelectedTags((prevSelected) =>
      prevSelected.includes(tag)
        ? prevSelected.filter((t) => t !== tag)
        : [...prevSelected, tag]
    );
  };
  return (
    <div className="w-full mt-1">
      <h2 className="text-lg font-bold mb-4">TAGS</h2>

      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Digite uma nova tag"
          className="flex-grow px-4 py-2 border border-gray-300 rounded-md"
          value={newTag}
          onChange={(e) => setNewTag(e.target.value)}
        />
        <button
          className="bg-primary text-white p-2 rounded-md"
          onClick={handleAddTag}
        >
          <FaPlus />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {tags?.map((tag) => (
          <div
            key={tag}
            className={`px-4 py-2 rounded-full cursor-pointer ${
              selectedTags.includes(tag) ? "bg-primary text-white" : "bg-gray-200 text-gray-700"
            }`}
            onClick={() => handleSelectTag(tag)}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tag;
