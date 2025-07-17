import DropzonePage from '@/features/Home/components/DropzonePage';
import FilesList from '@/features/Home/components/FilesList';

import { FileResponse } from '../hooks/useGetFilesByUser';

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
