import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import Tag from "./Tag";
import useGetTagsByUser from "../../features/Home/hooks/useGetTagsByUser";

import useGetPreSignedUrl from "../../features/Home/hooks/useGetPreSignedUrl";
import useUploadToPreSignedUrl from "../../features/Home/hooks/useUploadToPreSignedUrl";


function Dropzone() {
  const { data, isLoading } = useGetTagsByUser();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { mutate: getPreSignedUrlMutation } = useGetPreSignedUrl();
  const uploadToPreSignedUrlMutation = useUploadToPreSignedUrl();

  // Handler para o drop de arquivos
  const onDrop = (acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const fileData = {
        name: file.name,
        size: file.size,
        extension: file.type.split("/").pop() ?? "", 
        user_id: "ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd",
        tag_ids: selectedTags,
      };
      console.log('fileData', fileData)
      getPreSignedUrlMutation(fileData, {
        onSuccess: (preSignedUrl) => {
      

          console.log('respibse', preSignedUrl)
          // uploadToPreSignedUrlMutation.mutate({ file, preSignedUrl }, {
          //   onSuccess: () => {
          //     setSelectedTags([]);
          //     alert("Arquivo enviado com sucesso!");
          //   },
          //   onError: (error) => {
          //     console.error("Erro no upload do arquivo:", error);
          //     alert("Erro ao fazer o upload do arquivo");
          //   },
          // });
        },
        onError: (error) => {
          console.error("Erro ao obter URL pré-assinada:", error);
          alert("Erro ao obter URL pré-assinada");
        },
      });
    });
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl shadow-sm w-1/2 gap-4 min-w-96 ">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>
      <span>Arraste e solte seus arquivos ou busque no seu computador</span>

      <div
        {...getRootProps()}
        className="flex flex-col items-center justify-center px-4 py-12 border border-gray-400 rounded-xl w-full gap-4 border-dashed cursor-pointer"
      >
        <input {...getInputProps()} />
        <FaCloudUploadAlt className="w-12 h-12 text-primary" />
        <div className="flex flex-col items-center justify-center gap-2">
          <span>Arraste e solte os arquivos aqui</span>
          <button className="bg-primary text-white px-8 py-2 rounded-full">
            Selecionar arquivo
          </button>
        </div>
      </div>

      <Tag
        isLoading={isLoading}
        tags={data?.tags ?? []}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
      />
    </div>
  );
}

export default Dropzone;
