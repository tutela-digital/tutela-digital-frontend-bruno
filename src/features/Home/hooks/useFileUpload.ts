/* eslint-disable @typescript-eslint/no-explicit-any */
import { useToast } from '@/hooks/use-toast';
import useFilesFilters from './useFilesFilters';
import { useCallback, useMemo, useState } from 'react';
import useGetPreSignedUrl from './useGetPreSignedUrl';
import useAuth from '@/features/Cadastro/hooks/useAuth';
import { useModal } from '@ebay/nice-modal-react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import {
  FileUploadData,
  PreSignedUrlResponse,
} from '@/features/Home/components/Dropzone';
import queryClient from '@/infra/reactQueryConfig';
import { DigitalCertificate } from '../components/CertificateSelect';

export const useFileUpload = (selectedCertificate: DigitalCertificate) => {
  const { toast } = useToast();
  const { sortBy, tagIds, pageNumber } = useFilesFilters();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const {
    mutate: getPreSignedUrlMutation,
    isPending: isPendingGetPreSignedUrl,
  } = useGetPreSignedUrl();

  const token = useAuth(state => state.token);
  const modal = useModal();
  const initializeDigitalSign = useMutation({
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
          const finalizeResponse = await axios.post(
            `https://staging-files-bry-sign-api.tuteladigital.com.br/finalize/${fileId}`,
            data,
            {
              headers: {
                Authorization: `Bearer ${token}`,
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
      toast({
        title:
          'O upload e a assinatura digital do arquivo foram realizados com sucesso',
        variant: 'success',
      });
      modal.hide();
    },
    onError: error => {
      console.error('Erro ao finalizar o arquivo:', error);
      toast({
        title: 'Erro ao realizar o upload do arquivo',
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
      getPreSignedUrlMutation,
      selectedCertificate,
      initializeDigitalSign,
      sortBy,
      tagIds,
      pageNumber,
      toast,
    ]
  );

  const isLoading = useMemo(() => {
    return {
      isPendingUpload: isPendingGetPreSignedUrl,
      isSignLoading: initializeDigitalSign.isPending,
    };
  }, [isPendingGetPreSignedUrl, initializeDigitalSign.isPending]);

  return useMemo(
    () => ({
      uploadFiles,
      selectedTags,
      setSelectedTags,
      isLoading,
    }),
    [uploadFiles, selectedTags, isLoading]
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
