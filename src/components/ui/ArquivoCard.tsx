import { FaDownload, FaEye, FaFilePdf, FaSpinner } from 'react-icons/fa';
import Button from '../../features/Login/components/Button';
import { FileResponse } from '@/features/Home/hooks/useGetFilesByUser';
import { parseISO, format } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/popover';
import { ScrollArea } from '@/shared/scrollarea';
import useRequestDownload from '@/features/Home/hooks/useRequestDownload';

const getStatusText = (status: string) => {
  if (
    [
      'CREATED',
      'WAITING_UPLOAD',
      'UPLOADED',
      'ENCRYPTED',
      'STORED',
      'SENDING_TO_BLOCKCHAIN',
    ].includes(status)
  ) {
    return 'Processando arquivo';
  }
  return 'Arquivo processado';
};

interface ArquivoCardProps {
  arquivo: FileResponse;
}
function ArquivoCard({ arquivo }: ArquivoCardProps) {
  const formattedDate = format(parseISO(arquivo.created_at), 'dd/MM/yyyy');
  return (
    <div className="flex flex-col gap-2 border border-slate-300 rounded-sm shadow-sm basis-[calc(25%-0.5rem)] h-72">
      <div className="bg-slate-100 p-2 border-b border-slate-300">
        <span>{arquivo.id.slice(arquivo.id.length - 10)}</span>
      </div>
      <div className="px-4 grow">
        <div className="border-b border-slate-300 flex flex-col items-center justify-center h-full gap-2">
          <FaFilePdf className="text-gray-500 text-5xl" />
          <span className="text-primary font-bold">{arquivo.name}</span>
          <div className="border-b-2 w-52"></div>
          <div className="flex justify-between flex-col w-full mt-2">
            {/* <span className="text-blue-950 font-bold">
              <span className="font-semibold">Tamanho: </span>
              {arquivo.size / 1000} MB
            </span> */}
            <span className="font-bold text-gray-600">
              <span className="font-semibold">Criado em: </span> {formattedDate}
            </span>
            <span className="font-bold text-blue-600">
              <span className="font-semibold text-gray-600">Status: </span>{' '}
              {getStatusText(arquivo.status)}
            </span>
          </div>
        </div>
      </div>
      <PopoverDetalhes arquivo={arquivo} />
    </div>
  );
}

export default ArquivoCard;
interface PopoverDetalhesProps {
  arquivo: FileResponse;
}

const PopoverDetalhes = ({ arquivo }: PopoverDetalhesProps) => {
  const { mutate: solicitarDownload, isPending } = useRequestDownload();
  const isProcessado = getStatusText(arquivo.status) === 'Arquivo processado';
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
          <ScrollArea className="bg-white  ">
            <div className=" py-2">
              <h2 className="text-lg font-bold mb-2">
                Detalhes do Arquivo - {arquivo.id.slice(arquivo.id.length - 10)}
              </h2>
              <div className="border-b border-gray-300 mb-4"></div>{' '}
              <div className="space-y-2 font-bold text-gray-600">
                <div>
                  <span className="font-bold">Nome: </span>
                  <span>{arquivo.name}</span>
                </div>
                <div>
                  <span className="font-bold">Tamanho: </span>
                  <span>{arquivo.size / 1000} MB</span>
                </div>
                <div>
                  <span className="font-bold">Status: </span>
                  <span className="font-bold  text-blue-600">
                    {getStatusText(arquivo.status)}
                  </span>
                </div>
                <div>
                  <span className="font-bold">Criado em: </span>
                  <span>
                    {format(parseISO(arquivo.created_at), 'dd/MM/yyyy')}
                  </span>
                </div>
                <div>
                  <span className="font-bold">Atualizado em: </span>
                  <span>
                    {format(parseISO(arquivo.updated_at), 'dd/MM/yyyy')}
                  </span>
                </div>
              </div>
              <div className="border-t border-gray-300 mt-4"></div>{' '}
            </div>
            <span className="font-bold">Tags</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {arquivo.tags?.map(tag => (
                <div
                  key={tag.id}
                  className={`px-2 py-1 rounded-sm  bg-primary text-white`}
                >
                  {tag.name}
                </div>
              ))}
            </div>
            <div className="border-t border-gray-300 mt-4"></div>
          </ScrollArea>
          {isProcessado && (
            <div className="flex items-center justify-center mt-2">
              <Button
                onClick={() => solicitarDownload(arquivo.id)}
                title={isPending ? 'Solicitando...' : 'Solicitar download'}
                Icon={isPending ? FaSpinner : FaDownload}
                disabled={isPending}
                className="py-2 w-auto"
              />
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};
