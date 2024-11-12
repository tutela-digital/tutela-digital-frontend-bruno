import { FaCloudUploadAlt } from "react-icons/fa";
import { useState } from "react";
import { useDropzone } from "react-dropzone";
import Tag from "./Tag";
import useGetTagsByUser from "../../features/Home/hooks/useGetTagsByUser";
import useGetPreSignedUrl from "../../features/Home/hooks/useGetPreSignedUrl";
import useUploadToPreSignedUrl from "../../features/Home/hooks/useUploadToPreSignedUrl";
import { useToast } from "@/hooks/use-toast";

function Dropzone() {
  const { data, isLoading } = useGetTagsByUser();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { mutate: getPreSignedUrlMutation } = useGetPreSignedUrl();
  const uploadToPreSignedUrlMutation = useUploadToPreSignedUrl();
  const { toast } = useToast();

  const onDrop = (acceptedFiles: File[]) => {
    if (selectedTags.length === 0) return; // Evita upload se nenhuma tag estiver selecionada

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
        onSuccess: (response, request) => {
          console.log('response', response);
          console.log('request', request);

          uploadToPreSignedUrlMutation.mutate(
            { file, fileId: response.id, userId: response.user_id, preSignedUrl: response.pre_signed_url },
            {
              onSuccess: () => {
                setSelectedTags([]);
                toast({ title: "Arquivo enviado com sucesso!" });
              },
              onError: (error) => {
                console.error("Erro no upload do arquivo:", error);
                alert("Erro ao fazer o upload do arquivo");
              },
            }
          );
        },
        onError: (error) => {
          console.error("Erro ao obter URL pré-assinada:", error);
          alert("Erro ao obter URL pré-assinada");
        },
      });
    });
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    disabled: selectedTags.length === 0, // Desabilita o dropzone sem tags selecionadas
  });

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl shadow-sm w-1/2 gap-4 min-w-96">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>
      <span>Arraste e solte seus arquivos ou busque no seu computador.<br />É necessário selecionar ao menos uma tag para enviar o arquivo.</span>

      <div
        {...getRootProps({
          className: `flex flex-col items-center justify-center px-4 py-12 border rounded-xl w-full gap-4 border-dashed cursor-pointer ${
            selectedTags.length === 0 ? "border-gray-400 opacity-50 cursor-not-allowed" : "border-gray-400"
          }`,
        })}
      >
        <input {...getInputProps()} disabled={selectedTags.length === 0} />
        <FaCloudUploadAlt className={`w-12 h-12 ${selectedTags.length === 0 ? "text-gray-400" : "text-primary"}`} />
        <div className="flex flex-col items-center justify-center gap-2">
          <span>Arraste e solte os arquivos aqui</span>
          <button
            className="bg-primary text-white px-8 py-2 rounded-full"
            disabled={selectedTags.length === 0}
            style={{ opacity: selectedTags.length === 0 ? 0.5 : 1 }}
          >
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
