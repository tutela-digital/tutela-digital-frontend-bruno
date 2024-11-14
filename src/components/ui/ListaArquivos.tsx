import { FileResponse } from '@/features/Home/hooks/useGetFilesByUser';
import ArquivoCard from './ArquivoCard';
import useFilesFilters from '@/features/Home/hooks/useFilesFilters';

function ArquivoFilter() {
  const { sortBy, setSortByFilter } = useFilesFilters();

  return (
    <div className="w-full flex p-2 bg-slate-100 border-b-2">
      <select
        value={sortBy}
        onChange={e => setSortByFilter(e.target.value)}
        className="w-auto p-2 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      >
        <option value={'id'}>Ordenar por</option>
        <option value="name">Nome</option>
        <option value="createdAt">Data de criação</option>
      </select>
    </div>
  );
}

function ArquivoList({ files }: { files: FileResponse[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((file, i) => (
        <ArquivoCard key={i} arquivo={file} />
      ))}
    </div>
  );
}

function ListaArquivos({
  files,
  isLoading,
}: {
  files: FileResponse[];
  isLoading: boolean;
}) {
  return (
    <div className="bg-white shadow-md w-4/5 mx-auto p-4 flex flex-col gap-2 mb-5">
      <span>Meus arquivos</span>
      <ArquivoFilter />
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-4 h-72">
          <div className="loader w-12 h-12 border-4 border-t-primary border-gray-200 rounded-full animate-spin"></div>
          <span className="text-lg font-semibold">Carregando arquivos</span>
        </div>
      ) : (
        <ArquivoList files={files} />
      )}
    </div>
  );
}

export default ListaArquivos;
