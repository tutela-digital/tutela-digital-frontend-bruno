import { useRef } from 'react';

import { format, parseISO } from 'date-fns';
import { Button } from 'primereact/button';
import { OverlayPanel } from 'primereact/overlaypanel';
import { ScrollPanel } from 'primereact/scrollpanel';

import { FileResponse } from '../hooks/useGetFilesByUser';
import useRequestDownload from '../hooks/useRequestDownload';
import { getStatusText } from '../utils/fileHelpers';

import { DownloadButton } from './DownloadButton';
import { FileDetailsContent } from './FileDetailsContent';

interface FileDetailsPopoverProps {
  arquivo: FileResponse;
}

export function FileDetailsPopover({ arquivo }: FileDetailsPopoverProps) {
  const { mutate: requestDownload, isPending } = useRequestDownload();
  const isProcessed = getStatusText(arquivo.status) === 'Relatório gerado';
  const formattedDate = format(parseISO(arquivo.created_at), 'dd/MM/yyyy');
  const fileId = arquivo.id.slice(-10);
  const op = useRef<OverlayPanel>(null);

  return (
    <div className="flex justify-center">
      <Button
        label="Ver detalhes"
        icon="pi pi-eye"
        className="primary-button"
        onClick={e => op.current?.toggle(e)}
      />

      <OverlayPanel ref={op} className="w-96">
        <ScrollPanel className="h-full">
          <FileDetailsContent
            file={arquivo}
            fileId={fileId}
            formattedDate={formattedDate}
          />

          {isProcessed && (
            <DownloadButton
              onDownload={() => requestDownload(arquivo.id)}
              isPending={isPending}
            />
          )}
        </ScrollPanel>
      </OverlayPanel>
    </div>
  );
}
