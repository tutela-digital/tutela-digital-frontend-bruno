import { FileResponse } from '../hooks/useGetFilesByUser';
import { FaEye } from 'react-icons/fa';
import { format, parseISO } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/popover';
import { ScrollArea } from '@/shared/scrollarea';
import Button from '../../Login/components/Button';
import useRequestDownload from '../hooks/useRequestDownload';
import { getStatusText } from '../utils/fileHelpers';
import { FileDetailsContent } from './FileDetailsContent';
import { DownloadButton } from './DownloadButton';

interface FileDetailsPopoverProps {
  arquivo: FileResponse;
}

export function FileDetailsPopover({ arquivo }: FileDetailsPopoverProps) {
  const { mutate: solicitarDownload, isPending } = useRequestDownload();
  const isProcessado = getStatusText(arquivo.status) === 'Arquivo processado';
  const formattedDate = format(parseISO(arquivo.created_at), 'dd/MM/yyyy');
  const fileId = arquivo.id.slice(-10);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="flex items-center justify-center p-2 pt-0">
          <Button
            title="Ver detalhes"
            Icon={FaEye}
            className="py-1 px-4 w-auto my-0"
          />
        </div>
      </PopoverTrigger>

      <PopoverContent side="top" className="bg-white w-96 relative">
        <div className="flex flex-col h-full">
          <ScrollArea className="bg-white">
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
          </ScrollArea>
        </div>
      </PopoverContent>
    </Popover>
  );
}
