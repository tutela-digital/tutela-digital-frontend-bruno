import useGetFilesByUser, {
  FileResponse,
} from '@/features/Home/hooks/useGetFilesByUser';
import ArquivoCard from './ArquivoCard';
import useFilesFilters from '@/features/Home/hooks/useFilesFilters';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Skeleton } from '../../../components/ui/skeleton';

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
        <div className="relative">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton
                key={i}
                className="flex flex-col gap-2 rounded-sm shadow-sm basis-[calc(25%-0.5rem)] h-72"
              />
            ))}
          </div>

          <div className="absolute inset-0 bg-white/70 z-10 flex flex-col items-center justify-center">
            <div className="loader w-12 h-12 border-4 border-t-primary border-gray-200 rounded-full animate-spin"></div>
            <span className="text-lg font-semibold mt-4">
              Carregando arquivos
            </span>
          </div>
        </div>
      ) : (
        <ArquivoList files={files} />
      )}
      {!isLoading && <Paginacao />}
    </div>
  );
}

export default ListaArquivos;

//Filtro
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
//Lista de arquivos
function ArquivoList({ files }: { files: FileResponse[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((file, i) => (
        <ArquivoCard key={i} arquivo={file} />
      ))}
    </div>
  );
}

//Componente de paginação
function Paginacao() {
  const { data } = useGetFilesByUser();
  const { pageNumber, setPageNumberFilter } = useFilesFilters();
  const totalPages = data?.totalPages;
  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumberFilter(pageNumber - 1);
    }
  };
  const handleNextPage = () => {
    if (pageNumber < totalPages) {
      setPageNumberFilter(pageNumber + 1);
    }
  };

  if (!totalPages) return null;

  return (
    <Pagination className="cursor-pointer">
      <PaginationContent>
        <PaginationItem className="cursor-pointer">
          <PaginationPrevious onClick={handlePreviousPage} />
        </PaginationItem>
        {[...Array(totalPages)].map((_, index) => (
          <PaginationItem key={index}>
            <PaginationLink
              onClick={() => setPageNumberFilter(index + 1)}
              isActive={pageNumber === index + 1}
            >
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem className="cursor-pointer">
          <PaginationNext onClick={handleNextPage} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
