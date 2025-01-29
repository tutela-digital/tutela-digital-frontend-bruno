import { FaTrash } from 'react-icons/fa';

interface FileListProps {
  files: File[];
  isUploading: boolean;
  onRemove: (index: number) => void;
  formatFileSize: (bytes: number) => string;
}

export const FileList: React.FC<FileListProps> = ({
  files,
  isUploading,
  onRemove,
  formatFileSize,
}) => (
  <div className="flex flex-col gap-2">
    <h3 className="font-semibold">Arquivos selecionados:</h3>
    {files.map((file, index) => (
      <div
        key={index}
        className="flex items-center justify-between p-3 bg-white rounded-lg shadow"
      >
        <div className="flex flex-col">
          <span className="font-medium">{file.name}</span>
          <span className="text-sm text-gray-500">
            {formatFileSize(file.size)}
          </span>
        </div>
        <button
          onClick={() => onRemove(index)}
          className="text-red-500 hover:text-red-700"
          disabled={isUploading}
        >
          <FaTrash />
        </button>
      </div>
    ))}
  </div>
);
