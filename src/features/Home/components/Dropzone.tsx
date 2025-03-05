/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useState } from 'react';
import useGetTagsByUser from '../hooks/useGetTagsByUser';
import useAuth from '@/features/Register/hooks/useAuth';
import { DropzoneContent } from './DropzoneContent';
import { CertificateSelect } from './CertificateSelect';
import { useCertificates } from '../hooks/useCertificates';
import { useFileUpload } from '../hooks/useFileUpload';
import Tag from './Tag';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Message } from 'primereact/message';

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

const detectBrowser = () => {
  const userAgent = window.navigator.userAgent.toLowerCase();

  if (userAgent.includes('firefox')) {
    return 'firefox';
  } else if (
    userAgent.includes('chrome') &&
    userAgent.includes('edg') === false
  ) {
    return 'chrome';
  } else {
    return 'other';
  }
};

const Dropzone: React.FC = React.memo(() => {
  const { data, isPending: isTagsPending } = useGetTagsByUser();
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const { certificates, extensionInstalled } = useCertificates();
  const USER_ID = useAuth(state => state.user_id) as string;
  const { uploadFiles, selectedTags, setSelectedTags, isLoading } =
    useFileUpload(selectedCertificate);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      uploadFiles(acceptedFiles, USER_ID);
    },
    [uploadFiles, USER_ID]
  );

  const handleSelectCertificate = useCallback((certificate: any) => {
    setSelectedCertificate(certificate);
  }, []);

  if (!extensionInstalled) {
    return (
      <div className="flex flex-col items-center justify-center p-6 border border-gray-200 rounded shadow-sm gap-4 text-center">
        <Message
          severity="error"
          className="w-full"
          content={
            <h3 className="text-2xl font-bold">
              Extensão para Assinatura Digital não instalada
            </h3>
          }
        />

        {detectBrowser() === 'chrome' && (
          <div className="space-y-4 w-full max-w-md">
            <p className="text-lg">
              Siga os passos para instalar a extensão da BRy no Chrome:
            </p>

            <ol className="list-decimal list-inside text-left space-y-2 bg-gray-50 p-4 rounded-lg">
              <li>
                <a
                  href="https://chrome.google.com/webstore/detail/mbpaklahifpfndjiefdfjhmkefppocfm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline hover:text-blue-800 transition-colors"
                >
                  Clique aqui para acessar a Extensão no Chrome WebStore
                </a>
              </li>
              <li>
                Clique no botão <strong>USAR NO CHROME</strong>
              </li>
              <li>
                Após instalar a extensão, clique no ícone dela e siga os passos
                para instalar o módulo de Assinatura Digital
              </li>
              <li>Volte para esta página e atualize a página</li>
            </ol>
          </div>
        )}

        {detectBrowser() === 'firefox' && (
          <div className="space-y-4 w-full max-w-md">
            <p className="text-lg">
              Siga os passos para instalar a extensão da BRy para Firefox:
            </p>
            <ol className="list-decimal list-inside text-left space-y-2 bg-gray-50 p-4 rounded-lg">
              <a
                href="https://addons.mozilla.org/pt-BR/firefox/addon/assinatura-digital-navegador"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Instalar Extensão no Firefox
              </a>
              <li>
                Após instalar a extensão, clique no ícone dela e siga os passos
                para instalar o módulo de Assinatura Digital
              </li>
              <li>Volte para esta página e atualize a página</li>
            </ol>
          </div>
        )}
      </div>
    );
  }

  if (isLoading.isPendingUpload || isLoading.isSignLoading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-72">
        <ProgressSpinner style={{ width: '3rem', height: '3rem' }} />
        <span className="text-lg font-semibold">
          {isLoading.isPendingUpload
            ? 'Fazendo upload do arquivo'
            : 'Realizando a assinatura digital do arquivo'}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded shadow-sm gap-4">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>

      {certificates.length > 0 && (
        <div className="w-full">
          <CertificateSelect
            certificates={certificates}
            onSelectCertificate={handleSelectCertificate}
            selectedCertificate={selectedCertificate}
          />
        </div>
      )}
      {selectedCertificate && (
        <>
          <Tag
            isLoading={isTagsPending}
            tags={data?.tags.slice(0, 10) ?? []}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />
          <span>
            <b>
              3° Passo - Arraste e solte seus arquivos ou busque no seu
              computador.
            </b>
            <br />
          </span>

          <DropzoneContent selectedTags={selectedTags} onDrop={handleDrop} />
        </>
      )}
    </div>
  );
});

export default Dropzone;
