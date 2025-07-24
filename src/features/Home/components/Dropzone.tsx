/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useState } from 'react';

import { Message } from 'primereact/message';
import { ProgressBar } from 'primereact/progressbar';
import { ProgressSpinner } from 'primereact/progressspinner';

import useAuth from '@/features/Register/hooks/useAuth';
import { usePreventRefresh } from '@/shared/hooks/usePreventRefresh';

import { useFileUpload } from '../hooks/useFileUpload';
import useGetTagsByUser from '../hooks/useGetTagsByUser';

import { CertificateSelect } from './CertificateSelect';
import { DropzoneContent } from './DropzoneContent';
import Tag from './Tag';

export interface FileUploadData {
  name: string;
  size: number;
  extension: string;
  user_id: string;
  tag_ids: string[];
}

export interface PreSignedUrlResponse {
  id: string;
  user_id: string;
  pre_signed_url: string;
}

const Dropzone: React.FC = React.memo(() => {
  const { data, isPending: isTagsPending } = useGetTagsByUser();
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const USER_ID = useAuth(state => state.user_id) as string;
  const {
    uploadFiles,
    selectedTags,
    setSelectedTags,
    isLoading,
    uploadProgress,
  } = useFileUpload(selectedCertificate);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      uploadFiles(acceptedFiles, USER_ID);
    },
    [uploadFiles, USER_ID]
  );

  const handleSelectCertificate = useCallback((certificate: any) => {
    setSelectedCertificate(certificate);
  }, []);

  // Ativa a prevenção de atualização da página quando estiver carregando
  const isLoadingActive = isLoading.isPendingUpload || isLoading.isSignLoading;
  usePreventRefresh(
    isLoadingActive,
    'Operação de upload ou assinatura em andamento. Se você sair agora, o processo será interrompido.'
  );

  if (isLoadingActive) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-72">
        <ProgressSpinner style={{ width: '3rem', height: '3rem' }} />
        <span className="text-lg font-semibold">
          {isLoading.isPendingUpload
            ? 'Fazendo upload do arquivo'
            : 'Realizando a assinatura digital do arquivo'}
        </span>
        <div className="w-full max-w-md">
          <ProgressBar value={uploadProgress} />
        </div>
        <Message
          severity="warn"
          text={
            isLoading.isPendingUpload
              ? 'Upload em andamento, não feche ou atualize a página'
              : 'Assinatura digital em andamento, não feche ou atualize a página'
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded shadow-sm gap-4">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>

      <div className="w-full">
        <CertificateSelect
          onSelectCertificate={handleSelectCertificate}
          selectedCertificate={selectedCertificate}
        />
      </div>
      {selectedCertificate && (
        <>
          <Tag
            isLoading={isTagsPending}
            tags={data?.tags.slice(0, 10) ?? []}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />
          {selectedTags.length > 0 && (
            <>
              <span>
                <b>
                  3° Passo - Arraste e solte seus arquivos ou busque no seu
                  computador.
                </b>
                <br />
              </span>

              <DropzoneContent
                selectedTags={selectedTags}
                onDrop={handleDrop}
              />
            </>
          )}
        </>
      )}
    </div>
  );
});

export default Dropzone;
