import { FileResponse } from '../hooks/useGetFilesByUser';
import { format, parseISO } from 'date-fns';
import { OverlayPanel } from 'primereact/overlaypanel';
import { ScrollPanel } from 'primereact/scrollpanel';

import useRequestDownload from '../hooks/useRequestDownload';
import { getStatusText } from '../utils/fileHelpers';
import { FileDetailsContent } from './FileDetailsContent';
import { DownloadButton } from './DownloadButton';
import { Button } from 'primereact/button';
import { useRef } from 'react';

interface FileDetailsPopoverProps {
  arquivo: FileResponse;
}

export function FileDetailsPopover({ arquivo }: FileDetailsPopoverProps) {
  const { mutate: solicitarDownload, isPending } = useRequestDownload();
  const isProcessado = getStatusText(arquivo.status) === 'Arquivo processado';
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
            arquivo={arquivo}
            fileId={fileId}
            formattedDate={formattedDate}
          />

          {isProcessado && (
            <DownloadButton
              onDownload={() => solicitarDownload(arquivo.id)}
              isPending={isPending}
            />
          )}
        </ScrollPanel>
      </OverlayPanel>
    </div>
  );
}
