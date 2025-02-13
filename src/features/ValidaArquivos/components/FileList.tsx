import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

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
    {files.map((file, index) => (
      <Card key={index}>
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-medium text-gray-900">{file.name}</span>
            <Tag severity="info" value={formatFileSize(file.size)}></Tag>
          </div>
          <Button
            type="button"
            icon="pi pi-trash"
            className="text-red-500 hover:text-red-700"
            disabled={isUploading}
            onClick={() => onRemove(index)}
          />
        </div>
      </Card>
    ))}
  </div>
);
