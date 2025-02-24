import DropzonePage from '@/features/Home/components/DropzonePage';
import { FileResponse } from '../hooks/useGetFilesByUser';
import FilesList from '@/features/Home/components/FilesList';

function Listing({
  files,
  isLoading,
}: {
  files: FileResponse[];
  isLoading: boolean;
}) {
  return (
    <DropzonePage>
      <FilesList files={files} isLoading={isLoading} />
    </DropzonePage>
  );
}

export default Listing;
