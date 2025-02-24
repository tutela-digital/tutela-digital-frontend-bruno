import Dropzone from '@/features/Home/components/Dropzone';
import useGetFilesByUser from './hooks/useGetFilesByUser';
import Listing from './components/Listing';

export default function Home() {
  const { data, isLoading } = useGetFilesByUser();

  if (data?.files?.length === 0) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="w-1/2">
          <Dropzone />
        </div>
      </div>
    );
  }

  return <Listing files={data?.files ?? []} isLoading={isLoading} />;
}
