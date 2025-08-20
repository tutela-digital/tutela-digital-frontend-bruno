/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useMemo, useState } from 'react';

import { useMutation } from '@tanstack/react-query';

import {
  FileUploadData,
  PreSignedUrlResponse,
} from '@/features/Home/components/Dropzone';
import useAuth from '@/features/Register/hooks/useAuth';
import useBrowser from '@/features/Register/hooks/useBrowser';
import queryClient from '@/infra/reactQueryConfig';
import fileBryApi from '@/services/filesBryApi';
import { useToast } from '@/shared/hooks/use-toast';

import { DigitalCertificate } from '../components/CertificateSelect';
import { hideModalDropzone } from '../components/ModalDropzone';

import useFilesFilters from './useFilesFilters';
import useGetPreSignedUrl from './useGetPreSignedUrl';

// Tamanho máximo permitido para upload (80MB)
const MAX_SIZE = 80 * 1024 * 1024;

export const useFileUpload = (selectedCertificate: DigitalCertificate) => {
  const { toast } = useToast();
  const { sortBy, tagIds, pageNumber } = useFilesFilters();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const { browserInfo } = useBrowser();
  const {
    mutate: getPreSignedUrlMutation,
    isPending: isPendingGetPreSignedUrl,
  } = useGetPreSignedUrl();
  const token = useAuth(state => state.token);
  const initializeDigitalSign = useMutation({
    mutationFn: async (formData: FormData) => {
      const fileId = formData.get('fileId')!;
      formData.delete('fileId');

      // Resetar o progresso no início do upload
      setUploadProgress(0);

      const initializeResponse = await fileBryApi.post(
        `/initialize/${fileId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
          // Adicionar monitoramento de progresso do upload
          onUploadProgress: (progressEvent: any) => {
            if (progressEvent.total) {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              setUploadProgress(percentCompleted);
            }
          },
        }
      );

      //passo 2 - preparar dados para funcao sign da extensao

      const payloadSign = createInitializePayload(
        initializeResponse.data.signedAttributes[0].content
      );

      const certificadoId = selectedCertificate.certId;

      // passo 3 - chamada da assinatura pela extensao
      await (window as any).BryWebExtension?.sign(certificadoId, payloadSign)
        .then(async (responseSignature: any) => {
          const data = createFinalizePayload(
            initializeResponse.data.signedAttributes[0].content,
            responseSignature.assinaturas[0].hashes[0],
            formData,
            selectedCertificate
          );
          // Resetar o progresso para o processo de finalização
          setUploadProgress(0);

          const finalizeResponse = await fileBryApi.post(
            `/finalize/${fileId}`,
            data,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
              },
              // Adicionar monitoramento de progresso da finalização
              onUploadProgress: (progressEvent: any) => {
                if (progressEvent.total) {
                  const percentCompleted = Math.round(
                    (progressEvent.loaded * 100) / progressEvent.total
                  );
                  setUploadProgress(percentCompleted);
                }
              },
            }
          );

          return finalizeResponse;
        })
        .catch((error: any) => {
          console.error('Erro ao assinar o arquivo:', error);
          toast({
            title: 'Erro ao assinar o arquivo',
            variant: 'destructive',
          });
        });
    },
    onSuccess: () => {
      // Definir progresso como 100% quando concluído com sucesso
      setUploadProgress(100);
      toast({
        title:
          'O upload e a assinatura digital do arquivo foram realizados com sucesso',
        variant: 'success',
      });
      hideModalDropzone();
    },
    onError: error => {
      console.error('Erro ao finalizar o arquivo:', error);
      toast({
        title: 'Erro ao realizar o upload do arquivo',
        variant: 'destructive',
      });
      hideModalDropzone();
    },
  });

  // Função para validar o tamanho do arquivo
  const validateFileSize = useCallback(
    (file: File): boolean => {
      if (file.size > MAX_SIZE) {
        toast({
          title: 'Tamanho máximo excedido',
          description: `O arquivo ${file.name} excede o limite de 80MB`,
          variant: 'destructive',
        });
        return false;
      }
      return true;
    },
    [toast]
  );

  const uploadFiles = useCallback(
    (acceptedFiles: File[], userId: string) => {
      if (selectedTags.length === 0) return;

      acceptedFiles.forEach(file => {
        // Validar o tamanho do arquivo antes de prosseguir com o upload
        if (!validateFileSize(file)) return;

        const fileData: FileUploadData = {
          name: file.name,
          size: file.size,
          extension: file.type.split('/').pop() ?? '',
          user_id: userId,
          tag_ids: selectedTags,
          additional_information: {
            ip: browserInfo?.ip || '',
            browser: browserInfo?.browser || '',
            so: browserInfo?.os || '',
            latitude: browserInfo?.latitude ? String(browserInfo.latitude) : '',
            longitude: browserInfo?.longitude ? String(browserInfo.longitude) : '',
          },
        };

        getPreSignedUrlMutation(fileData, {
          onSuccess: (response: PreSignedUrlResponse) => {
            const fileId = response.id;

            const formDataUploadFile = createUploadFilePayload(
              selectedCertificate,
              file,
              fileId
            );

            initializeDigitalSign.mutate(formDataUploadFile);

            queryClient.invalidateQueries({
              queryKey: ['filesByUser', userId, sortBy, tagIds, pageNumber],
            });
          },
          onError: error => {
            console.error('Erro ao fazer upload do arquivo:', error);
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
      validateFileSize,
      getPreSignedUrlMutation,
      selectedCertificate,
      initializeDigitalSign,
      sortBy,
      tagIds,
      pageNumber,
      toast,
      browserInfo,
    ]
  );

  const isLoading = useMemo(() => {
    return {
      isPendingUpload:
        isPendingGetPreSignedUrl ||
        (initializeDigitalSign.isPending && uploadProgress < 100),
      isSignLoading: initializeDigitalSign.isPending && uploadProgress === 100,
      uploadProgress, // Adicionar o progresso do upload ao objeto isLoading
    };
  }, [
    isPendingGetPreSignedUrl,
    initializeDigitalSign.isPending,
    uploadProgress,
  ]);

  return useMemo(
    () => ({
      uploadFiles,
      selectedTags,
      setSelectedTags,
      isLoading,
      uploadProgress, // Expor o progresso do upload diretamente
    }),
    [uploadFiles, selectedTags, isLoading, uploadProgress]
  );
};

export const createInitializePayload = (signedContent: string) => ({
  algoritmoHash: 'SHA256',
  formatoDadosEntrada: 'Base64',
  formatoDadosSaida: 'Base64',
  assinaturas: [{ hashes: [signedContent] }],
});

export const createFinalizePayload = (
  signedAttributes: string,
  signatureValue: string,
  formData: FormData,
  certificate: DigitalCertificate
) => {
  const data = new FormData();
  data.append('certificate', certificate.certificateData);
  data.append('finalizationSignedAttributes', signedAttributes);
  data.append('finalizationSignatureValue', signatureValue);
  data.append('nonce', formData.get('nonce') as string);
  data.append('attached', 'true');
  data.append('profile', 'BASIC');
  data.append('hashAlgorithm', 'SHA256');
  data.append('certificate', certificate.certificateData);
  data.append('operationType', 'SIGNATURE');
  data.append('finalizationNonce', formData.get('documentNonce') as string);
  data.append('file', formData.get('file') as File);

  return data;
};

export const createUploadFilePayload = (
  selectedCertificate: DigitalCertificate,
  file: File,
  fileId: string
) => {
  const formData = new FormData();
  formData.append('nonce', Math.floor(Math.random() * 100000).toString());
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
  return formData;
};
