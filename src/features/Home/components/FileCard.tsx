import { format,parseISO } from 'date-fns';
import { Chip } from 'primereact/chip';
import { Panel } from 'primereact/panel';

import { FileResponse } from '../hooks/useGetFilesByUser';
import { getStatusText } from '../utils/fileHelpers';

import { FileDetailsPopover } from './FileDetailsPopover';

interface FileCardProps {
  file: FileResponse;
}

function FileCard({ file }: FileCardProps) {
  const formattedDate = format(parseISO(file.created_at), 'dd/MM/yyyy');
  const fileId = file.id.slice(-10);

  return (
    <Panel
      header={fileId}
      footer={<FileDetailsPopover arquivo={file} />}
      className="flex flex-col"
    >
      <div className="border-slate-300 flex flex-col items-center justify-center gap-4 h-full">
        <i className="pi pi-file-pdf text-5xl" />
        <span className="text-primary font-bold break-words w-64 line-clamp-2 h-12 text-center">
          {file.name}
        </span>

        <div className="flex gap-2 justify-between flex-col w-full  text-slate-600">
          <span className="font-bold flex items-center gap-2">
            <span>Criado em: </span>
            <Chip className="text-sm" label={formattedDate} />
          </span>
          <span className="font-bold flex items-center gap-2">
            <span>Status: </span>
            <Chip className="text-sm" label={getStatusText(file.status)} />
          </span>
        </div>
      </div>
    </Panel>
  );
}

export default FileCard;
