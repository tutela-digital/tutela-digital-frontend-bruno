import Dropzone from "@/components/ui/Dropzone";
import useGetFilesByUser from "./hooks/useGetFilesByUser";
import Listagem from "./components/Listagem";

export default function Home() {
  const { data, isLoading } = useGetFilesByUser();

  if (data?.length && data?.length === 0) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="w-1/2">
        <Dropzone />
        </div>
      </div>
    );
  }

  if(data?.length && data?.length > 0){
   return <Listagem files={data ?? []} isLoading={isLoading} />
  }

}

