import { FaEye, FaFilePdf } from "react-icons/fa";
import Button from "../../features/Login/components/Button";
import { FileResponse } from "@/features/Home/hooks/useGetFilesByUser";
import { parseISO,format } from "date-fns";

const getStatusText = (status: string) => {
  if(["CREATED", "WAITING_UPLOAD", "UPLOADED" , "ENCRYPTED", "STORED", "SENDING_TO_BLOCKCHAIN"].includes(status)){
    return "Processando arquivo"
  }
  return "Arquivo processado"
}


  interface ArquivoCardProps {
    arquivo: FileResponse;
  }
function ArquivoCard(
  { arquivo }: ArquivoCardProps
) {
  console.log('arquivo', arquivo)

  const formattedDate = format(parseISO(arquivo.created_at), "dd/MM/yyyy");
  return (
    <div className="flex flex-col gap-2 border border-slate-300 rounded-sm shadow-sm basis-[calc(25%-0.5rem)] h-80">
      <div className="bg-slate-100 p-2 border-b border-slate-300">
        <span>{arquivo.id.slice(arquivo.id.length-10 )}</span>
      </div>
      <div className="px-4 grow">
        <div className="border-b border-slate-300 flex flex-col items-center justify-center h-full gap-2">
          <FaFilePdf className="text-gray-500 text-5xl" />
          <span className="text-primary font-bold">{arquivo.name}</span>
          <div className="border-b-2 w-52"></div>
          <div className="flex justify-between flex-col w-full mt-2">
            <span className="text-blue-950 font-bold"><span className="font-semibold">Tamanho: </span>{arquivo.size / 1000} MB</span>
            <span className="font-bold text-gray-600"><span className="font-semibold">Criado em: </span> {formattedDate}</span>
            <span className="font-bold text-blue-600"><span className="font-semibold text-gray-600">Status: </span> {getStatusText(arquivo.status)}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center p-2 pt-0">
        <Button
          title="Ver detalhes"
          Icon={FaEye}
          className="py-1 px-4 w-auto my-0"
        />
      </div>
    </div>
  );
}

export default ArquivoCard;
