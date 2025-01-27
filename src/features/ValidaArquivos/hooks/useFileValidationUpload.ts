import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

interface FileUploadState {
  isUploading: boolean;
  files: File[];
}

const REQUIRED_FILES = 2;
const MAX_SIZE = 100 * 1024 * 1024; // 100MB em bytes

export const useFileValidationUpload = () => {
  const [uploadState, setUploadState] = useState<FileUploadState>({
    isUploading: false,
    files: [],
  });
  const { toast } = useToast();

  const validateFiles = (newFiles: File[]): boolean => {
    // Verifica se o total de arquivos será exatamente 2
    if (uploadState.files.length + newFiles.length > REQUIRED_FILES) {
      toast({
        title: 'Limite de arquivos excedido',
        description: 'É necessário enviar exatamente 2 arquivos',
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
    }

    // Verifica tamanho total dos arquivos
    const totalSize = allFiles.reduce((acc, file) => acc + file.size, 0);
    if (totalSize > MAX_SIZE) {
      toast({
        title: 'Tamanho máximo excedido',
        description: 'O tamanho total dos arquivos não pode ultrapassar 100MB',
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

  const uploadFiles = async (url: string) => {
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

      await axios.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      toast({
        title: 'Upload realizado com sucesso',
        variant: 'success',
      });

      setUploadState({ files: [], isUploading: false });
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
    handleDrop,
    removeFile,
    uploadFiles,
    isComplete: uploadState.files.length === REQUIRED_FILES,
  };
};
