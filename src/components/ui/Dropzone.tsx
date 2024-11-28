import { FaCloudUploadAlt } from 'react-icons/fa';
import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import Tag from './Tag';
import useGetTagsByUser from '../../features/Home/hooks/useGetTagsByUser';
import useGetPreSignedUrl from '../../features/Home/hooks/useGetPreSignedUrl';
import useUploadToPreSignedUrl from '../../features/Home/hooks/useUploadToPreSignedUrl';
import { useToast } from '@/hooks/use-toast';
import queryClient from '@/infra/reactQueryConfig';
import { hideModalDropzone } from '@/features/Home/components/ModalDropzone';
import useFilesFilters from '@/features/Home/hooks/useFilesFilters';

function Dropzone() {
  const { toast } = useToast();
  const { data, isPending } = useGetTagsByUser();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const { sortBy, tagIds, pageNumber } = useFilesFilters();
  const {
    mutate: getPreSignedUrlMutation,
    isPending: isPendingGetPreSignedUrl,
  } = useGetPreSignedUrl();
  const {
    mutate: uploadToPreSignedUrlMutation,
    isPending: isPendingUploadToPreSignedUrl,
  } = useUploadToPreSignedUrl();

  const isPendingUpload =
    isPendingGetPreSignedUrl || isPendingUploadToPreSignedUrl;

  const onDrop = (acceptedFiles: File[]) => {
    if (selectedTags.length === 0) return;

    acceptedFiles.forEach(file => {
      const fileData = {
        name: file.name,
        size: file.size,
        extension: file.type.split('/').pop() ?? '',
        user_id: 'ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd', //TODO - remover mock
        tag_ids: selectedTags,
      };

      getPreSignedUrlMutation(fileData, {
        onSuccess: response => {
          uploadToPreSignedUrlMutation(
            {
              file,
              fileId: response.id,
              userId: response.user_id,
              preSignedUrl: response.pre_signed_url,
            },
            {
              onSuccess: () => {
                setSelectedTags([]);
                queryClient.invalidateQueries({
                  queryKey: [
                    'filesByUser',
                    response.user_id,
                    sortBy,
                    tagIds,
                    pageNumber,
                  ],
                });
                toast({
                  title: 'Arquivo enviado com sucesso!',
                  variant: 'success',
                });
                hideModalDropzone();
              },
              onError: error => {
                console.error('Erro no upload do arquivo:', error);
                toast({
                  title:
                    'Houve um erro ao fazer o upload do arquivo, tente novamente.',
                  variant: 'destructive',
                });
              },
            }
          );
        },
        onError: error => {
          console.error('Erro ao obter URL pré-assinada:', error);
          alert('Erro ao obter URL pré-assinada');
        },
      });
    });
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    disabled: selectedTags.length === 0,
  });

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl shadow-sm   gap-4">

      {isPendingUpload ? (
        <div className="flex flex-col items-center justify-center gap-4 h-72">
          <div className="loader w-12 h-12 border-4 border-t-primary border-gray-200 rounded-full animate-spin"></div>
          <span className="text-lg font-semibold">
            Fazendo upload do arquivo
          </span>
        </div>
      ) : (
        <>
          <span className="text-2xl font-bold">
            Upload de arquivos digitais
          </span>
          <span >
            Arraste e solte seus arquivos ou busque no seu computador.
            <br />
          </span>
          {data?.tags.length === 0 ? (
            <b>
              É necessário cadastrar e selecionar ao menos uma tag para enviar
              o arquivo.
            </b>
          ) : (
            <b>
              É necessário selecionar ao menos uma tag para enviar o arquivo.
            </b>
          )}
          <Tag
            isLoading={isPending}
            tags={data?.tags.slice(0, 10) ?? []}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />
          <div className="border-t border-gray-300 mt-4"></div>
          <div
            {...getRootProps({
              className: `flex flex-col items-center justify-center px-4 py-12 mb-8 border rounded-xl w-full gap-4 border-dashed cursor-pointer ${selectedTags.length === 0
                ? 'border-gray-400 opacity-50 cursor-not-allowed'
                : 'border-gray-400'
                }`,
            })}
          >
            <input {...getInputProps()} disabled={selectedTags.length === 0} />
            <FaCloudUploadAlt
              className={`w-12 h-12 ${selectedTags.length === 0 ? 'text-gray-400' : 'text-primary'}`}
            />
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


        </>
      )}
    </div>
  );
}

export default Dropzone;
