import { FaCloudUploadAlt, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Paths } from "../../infra/paths";

function Dropzone() {
  const navigate = useNavigate();
  const [tags, setTags] = useState<string[]>(['tag existente 1', 'tag 2', ]);
  const [newTag, setNewTag] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag)) {
      setTags((prevTags) => [...prevTags, newTag.trim()]);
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
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl shadow-sm w-1/2 gap-4 min-w-96 ">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>
      <span>Arraste e solte seus arquivos ou busque no seu computador</span>

      <div className="flex flex-col items-center justify-center px-4 py-12 border border-gray-400 rounded-xl w-full gap-4 border-dashed">
        <FaCloudUploadAlt className="w-12 h-12 text-primary" />
        <div className="flex flex-col items-center justify-center gap-2">
          <span>Arraste e solte os arquivos aqui</span>
          <button
            className="bg-primary text-white px-8 py-2 rounded-full"
            onClick={() => {
              navigate(Paths.TMP);
            }}
          >
            Selecionar arquivo
          </button>
        </div>
      </div>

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
          {tags.map((tag) => (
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
    </div>
  );
}

export default Dropzone;
