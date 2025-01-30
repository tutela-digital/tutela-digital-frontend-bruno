import React from 'react';
import { useDropzone } from 'react-dropzone';
import { FaCloudUploadAlt } from 'react-icons/fa';
import { useFileValidationUpload } from '../hooks/useFileValidationUpload';
import { API_PATHS } from '@/infra/paths';
import { Header } from './Header';
import { FileList } from './FileList';
import { ValidationResponse } from './ValidationResponse';
import ReCAPTCHA from 'react-google-recaptcha';

export const FileValidationDropzone: React.FC = () => {
  const {
    files,
    isUploading,
    handleDrop,
    removeFile,
    uploadFiles,
    isComplete,
    response,
    formatFileSize,
    isCaptchaVerified,
    handleCaptchaChange,
  } = useFileValidationUpload();

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: handleDrop,
    disabled: isUploading || isComplete,
  });

  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl mx-auto p-4">
      <Header
        title="Validação de Assinatura Digital"
        description="Esta ferramenta permite verificar a autenticidade de documentos exportados da plataforma Tutela Digital."
        subDescription="Para realizar a validação, você precisa enviar dois arquivos: o documento original e o arquivo de assinatura digital (.sign) gerado pela plataforma."
      />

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
        <>
          <FileList
            files={files}
            isUploading={isUploading}
            onRemove={removeFile}
            formatFileSize={formatFileSize}
          />

          <div className="flex flex-col items-center gap-4">
            <ReCAPTCHA
              sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
              onChange={handleCaptchaChange}
            />

            <button
              onClick={() => uploadFiles(API_PATHS.VALIDATE_FILES)}
              disabled={isUploading || !isComplete || !isCaptchaVerified}
              className="bg-primary text-white px-8 py-2 rounded-full mt-4 disabled:opacity-50"
            >
              {isUploading
                ? 'Enviando...'
                : !isComplete
                  ? 'Selecione os 2 arquivos'
                  : !isCaptchaVerified
                    ? 'Complete a verificação'
                    : 'Validar arquivos'}
            </button>
          </div>
        </>
      )}

      {response && <ValidationResponse response={response} />}
    </div>
  );
};
