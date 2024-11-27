
import DropzonePage from "@/components/ui/DropzonePage";
import { FileResponse } from "../hooks/useGetFilesByUser";
import ListaArquivos from "@/components/ui/ListaArquivos";

function Listagem({ files, isLoading }: { files: FileResponse[], isLoading: boolean }) {
  return (
    <DropzonePage>
      <ListaArquivos files={files} isLoading={isLoading} />
    </DropzonePage>
  );
}

export default Listagem;
