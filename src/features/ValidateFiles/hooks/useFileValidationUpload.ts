import { useState } from 'react';

import fileBryApi from '@/services/filesBryApi';
import { useToast } from '@/shared/hooks/use-toast';

import { formatFileSize } from '../utils/fileUtils';

interface ValidationResponse {
  valid: boolean;
}

interface FileUploadState {
  isUploading: boolean;
  files: File[];
  response: ValidationResponse | null;
  isCaptchaVerified: boolean;
}

const REQUIRED_FILES = 2;
const MAX_SIZE = 80 * 1024 * 1024; // 80MB em bytes

export const useFileValidationUpload = () => {
  const [uploadState, setUploadState] = useState<FileUploadState>({
    isUploading: false,
    files: [],
    response: null,
    isCaptchaVerified: false,
  });
  const { toast } = useToast();

  const validateFiles = (newFiles: File[]): boolean => {
    // Verifica se o total de arquivos será exatamente 2
    if (uploadState.files.length + newFiles.length > REQUIRED_FILES) {
      toast({
        title: 'Limite de arquivos excedido',
        description:
          'É necessário enviar exatamente 2 arquivos: o documento original e o arquivo de assinatura (.sign)',
        variant: 'destructive',
      });
      return false;
    }

    // Verifica se os arquivos são diferentes
    const allFiles = [...uploadState.files, ...newFiles];
    if (allFiles.length === REQUIRED_FILES) {
      const [file1, file2] = allFiles;
      const isDuplicate =
        file1.name === file2.name &&
        file1.size === file2.size &&
        file1.lastModified === file2.lastModified;

      if (isDuplicate) {
        toast({
          title: 'Arquivos duplicados',
          description: 'Os dois arquivos não podem ser iguais',
          variant: 'destructive',
        });
        return false;
      }

      // Verifica se um dos arquivos tem extensão .sign
      const hasSignFile = allFiles.some(file =>
        file.name.toLowerCase().endsWith('.sign')
      );
      if (!hasSignFile) {
        toast({
          title: 'Arquivo de assinatura não encontrado',
          description: 'Um dos arquivos deve ter a extensão .sign',
          variant: 'destructive',
        });
        return false;
      }
    }

    // Verifica tamanho total dos arquivos
    const totalSize = allFiles.reduce((acc, file) => acc + file.size, 0);
    if (totalSize > MAX_SIZE) {
      toast({
        title: 'Tamanho máximo excedido',
        description: 'O tamanho total dos arquivos não pode ultrapassar 80MB',
        variant: 'destructive',
      });
      return false;
    }

    return true;
  };

  const handleDrop = (acceptedFiles: File[]) => {
    if (!validateFiles(acceptedFiles)) return;

    setUploadState(prev => ({
      ...prev,
      files: [...prev.files, ...acceptedFiles],
    }));
  };

  const removeFile = (index: number) => {
    setUploadState(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  };

  const handleCaptchaChange = (token: string | null) => {
    setUploadState(prev => ({
      ...prev,
      isCaptchaVerified: !!token,
    }));
  };

  const uploadFiles = async () => {
    if (!uploadState.isCaptchaVerified) {
      toast({
        title: 'Verificação necessária',
        description: 'Por favor, complete a verificação do reCAPTCHA',
        variant: 'destructive',
      });
      return;
    }

    if (uploadState.files.length !== REQUIRED_FILES) {
      toast({
        title: 'Número de arquivos inválido',
        description: 'É necessário selecionar exatamente 2 arquivos',
        variant: 'destructive',
      });
      return;
    }

    setUploadState(prev => ({ ...prev, isUploading: true }));

    try {
      const formData = new FormData();
      uploadState.files.forEach(file => {
        formData.append('files', file);
      });

      const response = await fileBryApi.post('/validation', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setUploadState(prev => ({
        ...prev,
        isUploading: false,
        response: response.data,
      }));

      toast({
        title: 'Validação realizada com sucesso',
        variant: 'success',
      });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      toast({
        title: 'Erro ao fazer upload',
        description: 'Tente novamente mais tarde',
        variant: 'destructive',
      });
      setUploadState(prev => ({ ...prev, isUploading: false }));
    }
  };

  return {
    files: uploadState.files,
    isUploading: uploadState.isUploading,
    response: uploadState.response,
    handleDrop,
    removeFile,
    uploadFiles,
    isComplete: uploadState.files.length === REQUIRED_FILES,
    formatFileSize,
    isCaptchaVerified: uploadState.isCaptchaVerified,
    handleCaptchaChange,
  };
};
