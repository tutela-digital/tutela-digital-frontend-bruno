/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useGetTagsByUser from '../../features/Home/hooks/useGetTagsByUser';
import { useToast } from '@/hooks/use-toast';
import queryClient from '@/infra/reactQueryConfig';
import useGetPreSignedUrl from '../../features/Home/hooks/useGetPreSignedUrl';
import useFilesFilters from '@/features/Home/hooks/useFilesFilters';
import useAuth from '@/features/Cadastro/hooks/useAuth';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { useDropzone } from 'react-dropzone';
import Tag from './Tag';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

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

const USER_ID = 'ENJl8XO6PbmLARBkW9xAazV0K4Zwor1QeM7Yd';

const useCertificates = () => {
  const [certificates, setCertificates] = useState<any[]>([]);
  const [extensionInstalled, setExtensionInstalled] = useState(false);

  const checkExtensionInstalled = useCallback(async () => {
    try {
      //Verifica se a extensão está instalada
      const isInstalled = await (
        window as any
      ).BryWebExtension?.isExtensionInstalled();
      //Verifica se o módulo nativo da extensão está instalado
      const isNativeModule = await (
        window as any
      ).BryWebExtension?.isNativeModuleInstalled();

      //Seta true se ambas as verificações forem verdadeiras
      setExtensionInstalled(isInstalled && isNativeModule);
    } catch (error) {
      console.error('Erro ao verificar instalação da extensão:', error);
      setExtensionInstalled(false);
    }
  }, []);

  const fetchCertificates = useCallback(async () => {
    //Verifica se o estado derivado das verificações anteriores é verdadeiro
    if (extensionInstalled) {
      try {
        const certs = await (window as any).BryWebExtension?.listCertificates();
        const formattedCertificates = certs.map((cert: any) => ({
          ...cert,
          label: cert.name,
        }));
        setCertificates(formattedCertificates);
      } catch (error) {
        console.error('Erro ao listar certificados:', error);
        setCertificates([]);
      }
    }
  }, [extensionInstalled]);

  useEffect(() => {
    checkExtensionInstalled();
    fetchCertificates();
  }, [checkExtensionInstalled, fetchCertificates]);

  return useMemo(
    () => ({
      certificates,
      extensionInstalled,
    }),
    [certificates, extensionInstalled]
  );
};

const useFileUpload = (selectedCertificate: any) => {
  const { toast } = useToast();
  const { sortBy, tagIds, pageNumber } = useFilesFilters();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const {
    mutate: getPreSignedUrlMutation,
    isPending: isPendingGetPreSignedUrl,
  } = useGetPreSignedUrl();

  const isPendingUpload = isPendingGetPreSignedUrl;
  const token = useAuth(state => state.token);

  const initialize = useMutation({
    mutationFn: async (formData: FormData) => {
      const fileId = formData.get('fileId')!;
      formData.delete('fileId');
      const initializeResponse = await axios.post(
        `https://staging-files-bry-sign-api.tuteladigital.com.br/initialize/${fileId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      //passo 2 - preparar dados para funcao sign da extensao
      console.log('initializeResponse', initializeResponse);

      const payloadSign = {
        algoritmoHash: 'SHA256',
        formatoDadosEntrada: 'Base64',
        formatoDadosSaida: 'Base64',
        assinaturas: [
          { hashes: [initializeResponse.data.signedAttributes[0].content] },
        ],
      };

      const certificadoId = selectedCertificate.certId;

      console.log('vai chamar sign');
      console.log('extensao', (window as any).BryWebExtension);
      console.log('certId', certificadoId);
      console.log('payload stringfy', JSON.stringify(payloadSign));

      // passo 3 - chamada da assinatura pela extensao
      await (window as any).BryWebExtension?.sign(certificadoId, payloadSign)
        .then(async (responseSignature: any) => {
          console.log('responseSignature chegou', responseSignature);

          //passo 4 - criando payload para finalize
          const data = new FormData();
          data.append('certificate', selectedCertificate.certificateData);
          data.append(
            'finalizationSignedAttributes',
            initializeResponse.data.signedAttributes[0].content
          );
          data.append(
            'finalizationSignatureValue',
            responseSignature.assinaturas[0].hashes[0]
          );
          data.append('nonce', formData.get('nonce')!);
          data.append('attached', 'true');
          data.append('profile', 'BASIC');
          data.append('hashAlgorithm', 'SHA256');
          data.append('certificate', selectedCertificate.certificateData);
          data.append('operationType', 'SIGNATURE');
          data.append('finalizationNonce', formData.get('documentNonce')!);
          data.append('file', formData.get('file')!);
          console.log('data', data);
          const finalizeResponse = await axios.post(
            `https://staging-files-bry-sign-api.tuteladigital.com.br/finalize/${fileId}`,
            data,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          console.log('finalizeResponse', finalizeResponse);

          // return finalizeResponse;
        })
        .catch((error: any) => {
          console.error('Erro ao assinar o arquivo:', error);
          toast({
            title: 'Erro ao assinar o arquivo',
            variant: 'destructive',
          });
        });
    },
    onError: error => {
      console.error('Erro ao finalizar o arquivo:', error);
      toast({
        title: 'Erro ao finalizar o arquivo',
        variant: 'destructive',
      });
    },
  });

  const uploadFiles = useCallback(
    (acceptedFiles: File[], userId: string) => {
      if (selectedTags.length === 0) return;

      acceptedFiles.forEach(file => {
        const fileData: FileUploadData = {
          name: file.name,
          size: file.size,
          extension: file.type.split('/').pop() ?? '',
          user_id: userId,
          tag_ids: selectedTags,
        };

        getPreSignedUrlMutation(fileData, {
          onSuccess: (response: PreSignedUrlResponse) => {
            const fileId = response.id;

            const formData = new FormData();
            formData.append(
              'nonce',
              Math.floor(Math.random() * 100000).toString()
            );
            formData.append('attached', 'true');
            formData.append('profile', 'BASIC');
            formData.append('hashAlgorithm', 'SHA256');
            formData.append('certificate', selectedCertificate.certificateData);
            formData.append('operationType', 'SIGNATURE');
            formData.append(
              'documentNonce',
              Math.floor(Math.random() * 100000).toString()
            );
            formData.append('file', file);
            formData.append('fileId', fileId);

            initialize.mutate(formData);

            queryClient.invalidateQueries({
              queryKey: ['filesByUser', userId, sortBy, tagIds, pageNumber],
            });

            toast({
              title: 'Arquivo assinado e enviado com sucesso',
              variant: 'success',
            });
          },
          onError: error => {
            console.error('Erro ao obter URL pré-assinada:', error);
            toast({
              title: 'Erro ao fazer upload do arquivo',
              variant: 'destructive',
            });
          },
        });
      });
    },
    [
      selectedTags,
      getPreSignedUrlMutation,
      selectedCertificate,
      initialize,
      sortBy,
      tagIds,
      pageNumber,
      toast,
    ]
  );

  return useMemo(
    () => ({
      uploadFiles,
      selectedTags,
      setSelectedTags,
      isPendingUpload,
    }),
    [uploadFiles, selectedTags, isPendingUpload]
  );
};

const CertificateSelect = React.memo<{
  certificates: any[];
  onSelectCertificate?: (certificado: any) => void;
  selectedCertificate: any;
}>(({ certificates, onSelectCertificate, selectedCertificate }) => {
  const handleCertificateChange = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const certificateId = event.target.value;
      onSelectCertificate?.(
        certificates.find((cert: any) => cert.certId === certificateId)
      );
    },
    [certificates, onSelectCertificate]
  );

  return (
    <div className="w-full space-y-2">
      <b className="block text-center mx-auto">
        1° Passo - Selecione um certificado para realizar a assinatura digital
        do seu arquivo
      </b>

      <select
        id="certificate-select"
        value={selectedCertificate?.certId || ''}
        onChange={handleCertificateChange}
        className="
          block 
          w-full 
          px-3 
          py-2 
          border 
          border-gray-300 
          rounded-md 
          shadow-sm 
          focus:outline-none 
          focus:ring-indigo-500 
          focus:border-indigo-500 
          sm:text-sm
        "
      >
        <option value="" disabled>
          Escolha um certificado
        </option>
        {certificates.map((cert: any, index: number) => (
          <option key={index} value={cert.certId}>
            {cert.label}
          </option>
        ))}
      </select>
    </div>
  );
});

export const DropzoneContent = React.memo<{
  selectedTags: string[];
  onDrop: (files: File[]) => void;
}>(props => {
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: props.onDrop,
    disabled: props.selectedTags.length === 0,
  });

  const isDisabled = props.selectedTags.length === 0;

  return (
    <div
      {...getRootProps({
        className: `flex flex-col items-center justify-center px-4 py-12 mb-8 border rounded-xl w-full gap-4 border-dashed cursor-pointer ${
          isDisabled
            ? 'border-gray-400 opacity-50 cursor-not-allowed'
            : 'border-gray-400'
        }`,
      })}
    >
      <input {...getInputProps()} disabled={isDisabled} />
      <FaCloudUploadAlt
        className={`w-12 h-12 ${isDisabled ? 'text-gray-400' : 'text-primary'}`}
      />
      <div className="flex flex-col items-center justify-center gap-2">
        <span>Arraste e solte os arquivos aqui</span>
        <button
          className="bg-primary text-white px-8 py-2 rounded-full"
          disabled={isDisabled}
          style={{ opacity: isDisabled ? 0.5 : 1 }}
        >
          Selecionar arquivo
        </button>
      </div>
    </div>
  );
});

const Dropzone: React.FC = React.memo(() => {
  const { data, isPending: isTagsPending } = useGetTagsByUser();
  const [selectedCertificate, setSelectedCertificate] = useState<any>(null);
  const { certificates, extensionInstalled } = useCertificates();

  const { uploadFiles, selectedTags, setSelectedTags, isPendingUpload } =
    useFileUpload(selectedCertificate);

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      uploadFiles(acceptedFiles, USER_ID);
    },
    [uploadFiles]
  );

  const handleSelectCertificate = useCallback((certificate: any) => {
    setSelectedCertificate(certificate);
  }, []);

  if (!extensionInstalled) {
    return (
      <div className="flex flex-col items-center justify-center p-6 border border-gray-200 rounded-xl shadow-sm gap-4 text-center">
        <h3 className="text-2xl font-bold text-red-600">
          Extensão para Assinatura Digital não instalada
        </h3>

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
              <li>Volte para esta página e atualize a página</li>
            </ol>
          </div>
        )}
      </div>
    );
  }

  if (isPendingUpload) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 h-72">
        <div className="loader w-12 h-12 border-4 border-t-primary border-gray-200 rounded-full animate-spin"></div>
        <span className="text-lg font-semibold">Fazendo upload do arquivo</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-xl shadow-sm  gap-4">
      <span className="text-2xl font-bold">Upload de arquivos digitais</span>

      {certificates.length > 0 && (
        <div className="w-full ">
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
