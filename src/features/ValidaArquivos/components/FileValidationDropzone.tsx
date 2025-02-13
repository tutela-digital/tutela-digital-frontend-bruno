import { useDropzone } from 'react-dropzone';
import { useFileValidationUpload } from '../hooks/useFileValidationUpload';
import { API_PATHS } from '@/infra/paths';
import { Header } from './Header';
import { FileList } from './FileList';
import { ValidationResponse } from './ValidationResponse';
import ReCAPTCHA from 'react-google-recaptcha';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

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
      <Header />
      <div className="text-center mb-2">
        <Message
          severity={files.length === 2 ? 'success' : 'info'} // Dynamic severity based on conditions
          text={`${files.length}/2 arquivos selecionados (um deve ter extensão .sign)`}
        />
      </div>
      {/* TODO: Discutir viabilidade de substituição deste componente */}
      {files.length < 2 && (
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
          <i className="pi pi-cloud-upload text-primary text-5xl" />
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <span>
              {isComplete
                ? 'Arquivos selecionados'
                : 'Arraste e solte os arquivos aqui'}
            </span>
            <span className="text-sm text-gray-500">
              Tamanho máximo total: 100MB
            </span>

            <Button
              label="Selecionar arquivos"
              className="bg-primary text-white px-8 py-2"
              disabled={isUploading || isComplete}
            />
          </div>
        </div>
      )}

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
            <Button
              label={
                isUploading
                  ? 'Enviando...'
                  : !isComplete
                    ? 'Selecione os 2 arquivos'
                    : !isCaptchaVerified
                      ? 'Complete a verificação'
                      : 'Validar arquivos'
              } // Dynamic label based on conditions
              onClick={() => uploadFiles(API_PATHS.VALIDATE_FILES)}
              disabled={isUploading || !isComplete || !isCaptchaVerified}
              className="bg-primary text-white px-8 py-2"
            />
          </div>
        </>
      )}

      {response && <ValidationResponse response={response} />}
    </div>
  );
};
