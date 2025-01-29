import { FileResponse } from '../hooks/useGetFilesByUser';
import { formatFileSize } from '../utils/fileHelpers';
import { getStatusText } from '../utils/fileHelpers';

interface FileDetailsContentProps {
  arquivo: FileResponse;
  fileId: string;
  formattedDate: string;
}

export function FileDetailsContent({
  arquivo,
  fileId,
  formattedDate,
}: FileDetailsContentProps) {
  return (
    <div className="py-2">
      <h2 className="text-lg font-bold mb-2">Detalhes do Arquivo - {fileId}</h2>
      <div className="border-b border-gray-300 mb-4" />
      <div className="space-y-2 font-bold text-gray-600">
        <div>
          <span>Nome: </span>
          <span>{arquivo.name}</span>
        </div>
        <div>
          <span className="font-bold">Tamanho: </span>
          <span>{formatFileSize(arquivo.size)}</span>
        </div>
        <div>
          <span className="font-bold">Status: </span>
          <span className="font-bold text-blue-600">
            {getStatusText(arquivo.status)}
          </span>
        </div>
        <div>
          <span className="font-bold">Criado em: </span>
          <span>{formattedDate}</span>
        </div>
      </div>
      <div className="border-t border-gray-300 mt-4" />

      <span className="font-bold">Tags</span>
      <div className="flex flex-wrap gap-2 mt-2">
        {arquivo.tags?.map(tag => (
          <div
            key={tag.id}
            className="px-2 py-1 rounded-sm bg-primary text-white"
          >
            {tag.name}
          </div>
        ))}
      </div>
      <div className="border-t border-gray-300 mt-4" />
    </div>
  );
}
