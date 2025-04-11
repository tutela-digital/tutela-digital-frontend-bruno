import { Divider } from 'primereact/divider';
import { FileResponse } from '../hooks/useGetFilesByUser';
import { formatFileSize } from '../utils/fileHelpers';
import { getStatusText } from '../utils/fileHelpers';
import { Tag } from 'primereact/tag';

interface FileDetailsContentProps {
  file: FileResponse;
  fileId: string;
  formattedDate: string;
}

export function FileDetailsContent({
  file,
  fileId,
  formattedDate,
}: FileDetailsContentProps) {
  return (
    <div className="py-2">
      <h2 className="text-lg font-bold mb-2">Detalhes do Arquivo - {fileId}</h2>
      <Divider />
      <div className="flex flex-col gap-2 text-gray-600">
        <div>
          <span className="font-bold">Nome: </span>
          <span>{file.name}</span>
        </div>
        <div>
          <span className="font-bold">Tamanho: </span>
          <span>{formatFileSize(file.size)}</span>
        </div>
        <div>
          <span className="font-bold">Status: </span>
          <span className="font-bold text-blue-600">
            {getStatusText(file.status)}
          </span>
        </div>
        <div>
          <span className="font-bold">Criado em: </span>
          <span>{formattedDate}</span>
        </div>
      </div>
      <Divider />

      <div className="flex items-center gap-2">
        <span className="font-bold">Categorias: </span>
        <div className="flex flex-wrap gap-2">
          {file.tags?.map(tag => (
            <Tag key={tag.id} className="bg-primary text-white">
              {tag.name}
            </Tag>
          ))}
        </div>
      </div>
    </div>
  );
}
