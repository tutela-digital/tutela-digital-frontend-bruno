import DropzonePage from "../../app/components/DropzonePage";
import ListaArquivos from "../../app/components/ListaArquivos";
import { FileResponse } from "./hooks/useGetFilesByUser";

function Listagem({ files, isLoading }: { files: FileResponse[], isLoading: boolean }) {
  return (
    <DropzonePage>
      <ListaArquivos files={files} isLoading={isLoading} />
    </DropzonePage>
  );
}

export default Listagem;
