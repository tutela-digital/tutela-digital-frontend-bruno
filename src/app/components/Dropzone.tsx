import { FaCloudUploadAlt,  } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Paths } from "../../infra/paths";
import Tag from "./Tag";
import useGetTagsByUser from "../../features/Home/hooks/useGetTagsByUser";

function Dropzone() {
  const navigate = useNavigate();
 const {data, isLoading} = useGetTagsByUser()
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  console.log(data)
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
      <Tag
      isLoading={isLoading}
        tags={data?.tags ?? []}
        selectedTags={selectedTags}
        onAddTag={(value)=>console.log("adicionou", value)}
        setSelectedTags={setSelectedTags}
      />
    </div>
  );
}

export default Dropzone;
