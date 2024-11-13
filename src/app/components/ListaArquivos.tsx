import { FileResponse } from "@/features/Home/hooks/useGetFilesByUser";
import ArquivoCard from "./ArquivoCard";

function ListaArquivos({ files, isLoading }: { files: FileResponse[], isLoading: boolean }) {

  console.log('arquivos', files)
  console.log('isLoading lista', isLoading)

  return (
    <div className="bg-white shadow-md w-4/5 mx-auto p-4 flex flex-col gap-2 mb-5">
      <span>Meus arquivos</span>

      <div className="w-full flex p-2 bg-slate-100 border-b-2">
        <select className="w-1/5 border-none bg-white p-2 border border-slate-400 rounded-sm">
          <option>Ordenar por</option>
          <option>Descrição</option>
          <option>Tamanho</option>
          <option>Data de criação</option>
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {files.map((file, i) => (
          <ArquivoCard key={i} arquivo={file} />
        ))}
      </div>
    </div>
  );
}

export default ListaArquivos;
