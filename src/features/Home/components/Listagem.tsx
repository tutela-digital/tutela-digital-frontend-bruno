import DropzonePage from '@/features/Home/components/DropzonePage';
import { FileResponse } from '../hooks/useGetFilesByUser';
import ListaArquivos from '@/features/Home/components/ListaArquivos';

function Listagem({
  files,
  isLoading,
}: {
  files: FileResponse[];
  isLoading: boolean;
}) {
  return (
    <DropzonePage>
      <ListaArquivos files={files} isLoading={isLoading} />
    </DropzonePage>
  );
}

export default Listagem;
