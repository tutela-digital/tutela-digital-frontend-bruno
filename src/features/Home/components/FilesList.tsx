import { Dropdown } from 'primereact/dropdown';
import { Paginator } from 'primereact/paginator';
import { Panel } from 'primereact/panel';
import { ProgressSpinner } from 'primereact/progressspinner';

import useFilesFilters from '@/features/Home/hooks/useFilesFilters';
import useGetFilesByUser, {
  FileResponse,
} from '@/features/Home/hooks/useGetFilesByUser';

import FileCard from './FileCard';

function FilesList({
  files,
  isLoading,
}: {
  files: FileResponse[];
  isLoading: boolean;
}) {
  return (
    <Panel
      headerTemplate={<FilesHeader />}
      footer={<Pagination />}
      className="shadow-md w-4/5 mx-auto flex flex-col max-w-[1296px]"
    >
      {isLoading ? (
        <div className="h-80 w-full flex items-center justify-center">
          <ProgressSpinner></ProgressSpinner>
        </div>
      ) : (
        <FileList files={files} />
      )}
    </Panel>
  );
}

export default FilesList;

//Filtro
function FileFilter() {
  const { sortBy, setSortByFilter } = useFilesFilters();
  const sortOptions = [
    { label: 'Ordenar por', value: 'id' },
    { label: 'Nome', value: 'name' },
    { label: 'Data de criação', value: 'createdAt' },
  ];

  return (
    <Dropdown
      value={sortBy}
      onChange={e => setSortByFilter(e.value)}
      options={sortOptions}
      className="w-auto"
    />
  );
}
//Lista de arquivos
function FileList({ files }: { files: FileResponse[] }) {
  return (
    <div className="flex h-fit flex-wrap gap-4 justify-center">
      {files.map((file, i) => (
        <FileCard key={i} file={file} />
      ))}
    </div>
  );
}

//Componente de paginação
function Pagination() {
  const { data } = useGetFilesByUser();
  const { pageNumber, setPageNumberFilter } = useFilesFilters();
  const totalPages = data?.totalPages;

  if (!totalPages) return null;

  const onPageChange = (event: { page: number }) => {
    setPageNumberFilter(event.page + 1);
  };

  return (
    <Paginator
      first={(pageNumber - 1) * 8}
      rows={8}
      totalRecords={totalPages * 8}
      onPageChange={onPageChange}
      className="flex justify-center"
    />
  );
}

function FilesHeader() {
  return (
    <div className=" bg-slate-50 flex justify-between items-center p-4 border">
      <h2 className="text-lg font-semibold">Meus Arquivos</h2>
      {FileFilter()}
    </div>
  );
}
