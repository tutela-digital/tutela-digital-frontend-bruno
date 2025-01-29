import React from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt, FaTrash } from 'react-icons/fa';
import { useFileValidationUpload } from '../hooks/useFileValidationUpload';
import { API_PATHS } from '@/infra/paths';

export const FileValidationDropzone: React.FC = () => {
  const {
    files,
    isUploading,
    handleDrop,
    removeFile,
    uploadFiles,
    isComplete,
    response,
  } = useFileValidationUpload();

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: handleDrop,
    disabled: isUploading || isComplete,
  });

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl mx-auto p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">
          Validação de Assinatura Digital
        </h1>
        <p className="text-gray-600 mb-2">
          Esta ferramenta permite verificar a autenticidade de documentos
          exportados da plataforma Tutela Digital.
        </p>
        <p className="text-gray-600">
          Para realizar a validação, você precisa enviar dois arquivos: o
          documento original e o arquivo de assinatura digital (.sign) gerado
          pela plataforma.
        </p>
      </div>

      <div className="text-center mb-2">
        <h2 className="text-lg font-semibold">
          Selecione os 2 arquivos para validação
        </h2>
        <p className="text-sm text-gray-500">
          {files.length}/2 arquivos selecionados (um deve ter extensão .sign)
        </p>
      </div>

      <div
        {...getRootProps({
          className: `flex flex-col items-center justify-center px-4 py-12 border rounded-xl w-full gap-4 border-dashed cursor-pointer 
          ${
            isUploading || isComplete
              ? 'border-gray-400 opacity-50 cursor-not-allowed'
              : 'border-gray-400 hover:border-primary'
          }`,
        })}
      >
        <input {...getInputProps()} />
        <FaCloudUploadAlt className="w-12 h-12 text-primary" />
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <span>
            {isComplete
              ? 'Arquivos selecionados'
              : 'Arraste e solte os arquivos aqui'}
          </span>
          <span className="text-sm text-gray-500">
            Tamanho máximo total: 100MB
          </span>
          <button
            className="bg-primary text-white px-8 py-2 rounded-full"
            disabled={isUploading || isComplete}
          >
            Selecionar arquivos
          </button>
        </div>
      </div>

      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold">Arquivos selecionados:</h3>
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-white rounded-lg shadow"
            >
              <div className="flex flex-col">
                <span className="font-medium">{file.name}</span>
                <span className="text-sm text-gray-500">
                  {formatFileSize(file.size)}
                </span>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="text-red-500 hover:text-red-700"
                disabled={isUploading}
              >
                <FaTrash />
              </button>
            </div>
          ))}

          <button
            onClick={() => uploadFiles(API_PATHS.VALIDATE_FILES)}
            disabled={isUploading || !isComplete}
            className="bg-primary text-white px-8 py-2 rounded-full mt-4 disabled:opacity-50"
          >
            {isUploading
              ? 'Enviando...'
              : !isComplete
                ? 'Selecione os 2 arquivos'
                : 'Validar arquivos'}
          </button>
        </div>
      )}

      {response && (
        <div className="mt-8">
          <h3 className="font-semibold mb-4">Resposta da Validação:</h3>
          <div className="bg-gray-100 p-4 rounded-lg">
            <pre className="whitespace-pre-wrap overflow-x-auto">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
