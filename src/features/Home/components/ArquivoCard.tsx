import { FaFilePdf } from 'react-icons/fa';
import { FileResponse } from '../hooks/useGetFilesByUser';
import { parseISO, format } from 'date-fns';
import { FileDetailsPopover } from './FileDetailsPopover';
import { getStatusText } from '../utils/fileHelpers';

interface ArquivoCardProps {
  arquivo: FileResponse;
}

function ArquivoCard({ arquivo }: ArquivoCardProps) {
  const formattedDate = format(parseISO(arquivo.created_at), 'dd/MM/yyyy');
  const fileId = arquivo.id.slice(-10);

  return (
    <div className="flex flex-col gap-2 border border-slate-300 rounded-sm shadow-sm basis-[calc(25%-0.5rem)] h-72">
      <div className="bg-slate-100 p-2 border-b border-slate-300">
        <span>{fileId}</span>
      </div>

      <div className="px-4 grow">
        <div className="border-b border-slate-300 flex flex-col items-center justify-center h-full gap-2">
          <FaFilePdf className="text-gray-500 text-5xl" />
          <span className="text-primary font-bold break-words w-64 line-clamp-2 h-12">
            {arquivo.name}
          </span>

          <div className="border-b-2 w-52" />

          <div className="flex justify-between flex-col w-full mt-2">
            <span className="font-bold text-gray-600">
              <span className="font-semibold">Criado em: </span>
              {formattedDate}
            </span>
            <span className="font-bold text-blue-600">
              <span className="font-semibold text-gray-600">Status: </span>
              {getStatusText(arquivo.status)}
            </span>
          </div>
        </div>
      </div>

      <FileDetailsPopover arquivo={arquivo} />
    </div>
  );
}

export default ArquivoCard;
