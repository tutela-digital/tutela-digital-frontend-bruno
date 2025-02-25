import { DataView } from 'primereact/dataview';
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
}) => {
  const itemTemplate = (file: File) => {
    const index = files.indexOf(file);
    return (
      <>
        <Card className="shadow-none">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <span className="font-medium text-slate-900">{file.name}</span>
              <Tag
                icon="pi pi-file-check"
                severity="info"
                value={formatFileSize(file.size)}
                className="bg-slate-500"
              ></Tag>
            </div>
            <Button
              type="button"
              icon="pi pi-trash"
              className="bg-white border-red-600  text-red-600 hover:text-red-800 hover:border-red-800"
              disabled={isUploading}
              onClick={() => onRemove(index)}
            />
          </div>
        </Card>
      </>
    );
  };

  return (
    <DataView
      header="Arquivos Selecionados"
      value={files}
      layout="list"
      itemTemplate={itemTemplate}
      className="shadow-lg"
    />
  );
};
