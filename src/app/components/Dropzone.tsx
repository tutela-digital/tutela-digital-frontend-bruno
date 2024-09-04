import { FaCloudUploadAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Paths } from "../../infra/paths";

function Dropzone() {

  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center p-8 border border-gray-200 rounded-xl shadow-sm w-1/2 gap-4 min-w-96 text-center -translate-y-1/3">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>
      <span>Arraste e solte seus arquivou ou busque no seu computador</span>

      <div className="flex flex-col items-center justify-center px-4 py-12 border border-gray-400 rounded-xl w-full gap-4 border-dashed">
        <FaCloudUploadAlt className="w-12 h-12 text-primary" />

        <div className="flex flex-col items-center justify-center gap-2">
          <span>Arraste e solte os arquivos aqui</span>
          <button className="bg-primary text-white px-8 py-2 rounded-full"
            onClick={() => {
              navigate(Paths.TMP)
            }}
          >
            Selecionar arquivo
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dropzone;
